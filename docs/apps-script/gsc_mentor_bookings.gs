/**
 * GSC mentor bookings: a copy of every booking to the programme inbox.
 *
 * Install on the grandstartupchallenge@cars24.com account, in a new Google Sheet
 * ("GSC mentor bookings") > Extensions > Apps Script. Enable Services > Google Calendar API.
 * Fill the "Mentors" tab, then run setupMentorBookings once. See docs/MENTOR-BOOKINGS.md.
 *
 * Every 10 minutes it reads each mentor's calendar (shared with this account) and, for each
 * GSC session that was booked, moved or cancelled since the last run:
 *   - emails a copy to GSC_BOOKINGS.copyTo
 *   - adds a row to the "Bookings" tab
 * Google Calendar itself already emails the founder and the mentor; this script does not.
 * No mentor addresses live in this file: they are read from the "Mentors" tab.
 */
var GSC_BOOKINGS = {
  copyTo: 'grandstartupchallenge@cars24.com',
  // Booked events take the title of the mentor's booking page. Each mentor names it
  // "GSC mentor session", so only those events are copied (their other meetings are ignored).
  titleContains: 'gsc mentor session',
  mentorsTab: 'Mentors',
  logTab: 'Bookings',
  firstRunLookbackHours: 24,
};
var GSC_BOOKING_HEADERS = ['Logged at', 'Change', 'Mentor', 'Founder', 'Founder email', 'Starts', 'Ends', 'Meet link', 'Booking notes', 'Event key', 'Status', 'Start (ISO)'];

/** Run once: creates the tabs, checks access to every mentor calendar, installs the 10-minute trigger. */
function setupMentorBookings() {
  if (typeof Calendar === 'undefined') throw new Error('Enable Services > Google Calendar API first.');
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var mentorsSheet = book.getSheetByName(GSC_BOOKINGS.mentorsTab) || book.insertSheet(GSC_BOOKINGS.mentorsTab);
  if (mentorsSheet.getLastRow() === 0) mentorsSheet.appendRow(['Mentor name', 'Calendar email']);
  var log = book.getSheetByName(GSC_BOOKINGS.logTab) || book.insertSheet(GSC_BOOKINGS.logTab);
  if (log.getLastRow() === 0) { log.appendRow(GSC_BOOKING_HEADERS); log.setFrozenRows(1); }

  var problems = [];
  readMentors_(book).forEach(function (m) {
    try { Calendar.Events.list(m.calendarId, { maxResults: 1 }); }
    catch (e) { problems.push(m.name + ' (' + m.calendarId + '): calendar not shared with this account yet'); }
  });

  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'checkMentorBookings') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('checkMentorBookings').timeBased().everyMinutes(10).create();
  checkMentorBookings();
  Logger.log(problems.length ? 'Set up. Not readable yet:\n' + problems.join('\n') : 'Set up. All mentor calendars are readable.');
}

/** Runs every 10 minutes. */
function checkMentorBookings() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    var book = SpreadsheetApp.getActiveSpreadsheet();
    var props = PropertiesService.getScriptProperties();
    var runStart = new Date();
    var since = props.getProperty('GSC_BOOKINGS_SINCE') ||
      new Date(runStart.getTime() - GSC_BOOKINGS.firstRunLookbackHours * 3600 * 1000).toISOString();
    var seen = readSeen_(book);
    var rows = [];

    readMentors_(book).forEach(function (mentor) {
      var pageToken;
      do {
        var res;
        try {
          res = Calendar.Events.list(mentor.calendarId, {
            updatedMin: since, showDeleted: true, singleEvents: true, maxResults: 250, pageToken: pageToken,
          });
        } catch (e) {
          console.warn('Cannot read calendar for ' + mentor.name + ': ' + e.message);
          break;
        }
        (res.items || []).forEach(function (ev) {
          var key = mentor.calendarId + '|' + ev.id;
          var prev = seen[key];
          var cancelled = ev.status === 'cancelled';
          // Cancelled events come back without a title, so they are matched by the key we logged.
          if (!prev && (cancelled || !isGscSession_(ev))) return;
          var start = startOf_(ev);
          var change = !prev ? 'New booking'
            : cancelled ? (prev.status === 'Cancelled' ? null : 'Cancelled')
            : prev.status === 'Cancelled' ? 'Re-booked'
            : (start && start !== prev.start) ? 'Rescheduled' : null;
          if (!change) return;
          var info = describe_(ev, mentor, prev);
          sendCopy_(change, mentor, info);
          rows.push([new Date(), change, mentor.name, info.founder, info.founderEmail, info.startText, info.endText,
            info.meet, info.notes, key, cancelled ? 'Cancelled' : 'Booked',
            // Leading apostrophe keeps Sheets from turning the timestamp into a date value.
            "'" + (start || (prev && prev.start) || '')]);
          seen[key] = { status: cancelled ? 'Cancelled' : 'Booked', start: start || (prev && prev.start), founder: info.founder, founderEmail: info.founderEmail };
        });
        pageToken = res.nextPageToken;
      } while (pageToken);
    });

    if (rows.length) {
      var log = book.getSheetByName(GSC_BOOKINGS.logTab);
      log.getRange(log.getLastRow() + 1, 1, rows.length, GSC_BOOKING_HEADERS.length).setValues(rows);
    }
    // One minute of overlap, so an edit made while this run was going is not missed.
    props.setProperty('GSC_BOOKINGS_SINCE', new Date(runStart.getTime() - 60 * 1000).toISOString());
  } finally {
    lock.releaseLock();
  }
}

function readMentors_(book) {
  var sheet = book.getSheetByName(GSC_BOOKINGS.mentorsTab);
  if (!sheet || sheet.getLastRow() < 2) return [];
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues()
    .map(function (r) { return { name: String(r[0]).trim(), calendarId: String(r[1]).trim().toLowerCase() }; })
    .filter(function (m) { return m.name && /@/.test(m.calendarId); });
}

/** Latest known state of every logged event, keyed by "<calendar>|<event id>". */
function readSeen_(book) {
  var seen = {};
  var log = book.getSheetByName(GSC_BOOKINGS.logTab);
  if (!log || log.getLastRow() < 2) return seen;
  log.getRange(2, 1, log.getLastRow() - 1, GSC_BOOKING_HEADERS.length).getValues().forEach(function (r) {
    seen[r[9]] = { status: r[10], start: String(r[11]), founder: r[3], founderEmail: r[4] };
  });
  return seen;
}

function isGscSession_(ev) {
  return String(ev.summary || '').toLowerCase().indexOf(GSC_BOOKINGS.titleContains) !== -1;
}

function startOf_(ev) {
  return ev.start ? (ev.start.dateTime || ev.start.date || '') : '';
}

function describe_(ev, mentor, prev) {
  var guest = (ev.attendees || []).filter(function (a) {
    return !a.self && !a.organizer && String(a.email || '').toLowerCase() !== mentor.calendarId && !a.resource;
  })[0] || {};
  var fmt = function (iso) {
    return iso ? Utilities.formatDate(new Date(iso), 'Asia/Kolkata', "EEE d MMM yyyy, h:mm a 'IST'") : '';
  };
  var meet = ev.hangoutLink || ((ev.conferenceData && ev.conferenceData.entryPoints) || [])
    .filter(function (p) { return p.entryPointType === 'video'; }).map(function (p) { return p.uri; })[0] || '';
  return {
    founder: guest.displayName || (prev && prev.founder) || '',
    founderEmail: guest.email || (prev && prev.founderEmail) || '',
    startText: fmt(startOf_(ev) || (prev && prev.start)),
    endText: fmt(ev.end && (ev.end.dateTime || ev.end.date)),
    meet: meet,
    notes: String(ev.description || '').replace(/<[^>]+>/g, ' ').replace(/\s+\n/g, '\n').trim().slice(0, 2000),
  };
}

function sendCopy_(change, mentor, info) {
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var row = function (label, value) {
    return value ? '<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top">' + label + '</td><td style="padding:6px 0">' + value + '</td></tr>' : '';
  };
  var subject = 'GSC mentor session · ' + change + ' · ' + mentor.name + (info.founder ? ' × ' + info.founder : '') + (info.startText ? ' · ' + info.startText : '');
  var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1d1a33">' +
    '<p style="font-size:16px;margin:0 0 12px"><b>' + esc(change) + '</b>: GSC mentor session</p>' +
    '<table style="border-collapse:collapse">' +
    row('Mentor', esc(mentor.name)) +
    row('Founder', esc(info.founder)) +
    row('Founder email', info.founderEmail ? '<a href="mailto:' + esc(info.founderEmail) + '">' + esc(info.founderEmail) + '</a>' : '') +
    row('When', esc(info.startText) + (info.endText ? ' – ' + esc(info.endText.replace(/^.*, /, '')) : '')) +
    row('Google Meet', info.meet ? '<a href="' + esc(info.meet) + '">' + esc(info.meet) + '</a>' : '') +
    row('Booking notes', esc(info.notes).replace(/\n/g, '<br>')) +
    '</table>' +
    '<p style="color:#888;font-size:12px;margin-top:18px">Automatic copy from the GSC mentor bookings sheet. Google Calendar has already emailed the founder and the mentor.</p></div>';
  MailApp.sendEmail({ to: GSC_BOOKINGS.copyTo, subject: subject, htmlBody: html, name: 'GSC mentor bookings' });
}
