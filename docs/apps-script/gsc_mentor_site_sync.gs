/**
 * GSC mentor sessions → website.
 *
 * Sends the booked mentor sessions to gsc.cars24.com so each startup sees its own
 * sessions on /mentors/your-mentor, and so the site can stop bookings after three.
 *
 * Install on the Google account that OWNS the booking pages (script.google.com > New project):
 *   1. Paste this file. Services (+) > Google Calendar API > Add.
 *   2. Project Settings > Script properties > add GSC_SYNC_SECRET (the site's MENTOR_SYNC_SECRET
 *      or admin secret; ask IT). Never paste the secret into this file.
 *   3. Run setupMentorSiteSync once and allow the permissions.
 * It then runs every 10 minutes. See docs/MENTOR-BOOKINGS.md.
 */
var GSC_SITE_SYNC = {
  url: 'https://gsc.cars24.com/api/admin/bookings',
  // Booked events are titled "<booking page title> (<who booked>)".
  titleStartsWith: 'gsc mentor session |',
  from: '2026-12-01T00:00:00+05:30',
  to: '2027-01-01T00:00:00+05:30',
};

/** Run once: installs the 10-minute trigger and does a first sync. */
function setupMentorSiteSync() {
  if (typeof Calendar === 'undefined') throw new Error('Enable Services > Google Calendar API first.');
  if (!PropertiesService.getScriptProperties().getProperty('GSC_SYNC_SECRET')) throw new Error('Add the GSC_SYNC_SECRET script property first.');
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'syncMentorSessions') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('syncMentorSessions').timeBased().everyMinutes(10).create();
  Logger.log('Set up. Sessions sent: ' + syncMentorSessions());
}

/** Runs every 10 minutes: sends every currently booked session. Cancelled ones simply drop out. */
function syncMentorSessions() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return 0;
  try {
    var bookings = [], pageToken;
    do {
      var res = Calendar.Events.list('primary', {
        timeMin: GSC_SITE_SYNC.from, timeMax: GSC_SITE_SYNC.to, singleEvents: true, maxResults: 250, pageToken: pageToken,
      });
      (res.items || []).forEach(function (ev) {
        var title = String(ev.summary || '');
        if (ev.status === 'cancelled' || title.toLowerCase().indexOf(GSC_SITE_SYNC.titleStartsWith) !== 0) return;
        if (!ev.start || !ev.start.dateTime || !ev.end || !ev.end.dateTime) return;
        // Only real bookings have a guest; the booking page itself has none.
        if (!(ev.attendees || []).length) return;
        var meet = ev.hangoutLink || '';
        bookings.push({ title: title, start: ev.start.dateTime, end: ev.end.dateTime, meet: /^https:\/\/meet\.google\.com\//.test(meet) ? meet : '' });
      });
      pageToken = res.nextPageToken;
    } while (pageToken);

    var response = UrlFetchApp.fetch(GSC_SITE_SYNC.url, {
      method: 'put', contentType: 'application/json', muteHttpExceptions: true,
      headers: { Authorization: 'Bearer ' + PropertiesService.getScriptProperties().getProperty('GSC_SYNC_SECRET') },
      payload: JSON.stringify({ bookings: bookings }),
    });
    if (response.getResponseCode() !== 200) throw new Error('Site refused the sync: HTTP ' + response.getResponseCode());
    return bookings.length;
  } finally {
    lock.releaseLock();
  }
}
