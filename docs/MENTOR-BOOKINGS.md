# Mentor booking copies to grandstartupchallenge@cars24.com

Founders book on each mentor's Google Calendar booking page. Google emails the founder
and the mentor by itself. This script adds a **copy to grandstartupchallenge@cars24.com**
for every booking, reschedule and cancellation, and keeps a log in a Google Sheet.

Script: `docs/apps-script/gsc_mentor_bookings.gs`. It runs on the GSC Google account every
10 minutes, so a copy arrives within about 10 minutes of the booking.

## 1. Each mentor (once)

1. **Booking page title:** name the appointment schedule **GSC mentor session**.
   Only events with this title are copied; the mentor's other meetings are ignored.
2. **Booking form:** add a required question, e.g. "Startup name and what you'd like help with".
   The answer appears in the copy under *Booking notes*.
3. **Share the calendar** with grandstartupchallenge@cars24.com:
   Google Calendar → Settings → the calendar → *Share with specific people* →
   add grandstartupchallenge@cars24.com with **See all event details**.

## 2. Programme team (once, signed in as grandstartupchallenge@cars24.com)

1. Create a Google Sheet called **GSC mentor bookings**.
2. Extensions → Apps Script. Paste `gsc_mentor_bookings.gs` into the editor and save.
3. In the editor: Services (+) → **Google Calendar API** → Add.
4. Run **setupMentorBookings** and allow the permissions it asks for.
   It creates two tabs: **Mentors** and **Bookings**.
5. In **Mentors**, add one row per mentor: *Mentor name* | *Calendar email*
   (the Google account that owns their booking page).
6. Run **setupMentorBookings** again. View → Logs lists any mentor whose calendar
   is not shared yet.
7. Test: book a slot on one mentor's page with your own email. Within 10 minutes a
   "New booking" email should reach grandstartupchallenge@cars24.com and a row should
   appear in **Bookings**.

Mentor email addresses stay in the Sheet, not in the code: the GitHub repo is public.

## What the copy contains

Mentor, founder name and email, date and time (IST), Google Meet link and the booking form answers.
Subject line, e.g. `GSC mentor session · New booking · Divanshu Saxena × Asha · Thu 3 Dec 2026, 10:00 AM IST`.

## Good to know

- Changes are copied as **New booking**, **Rescheduled**, **Cancelled** or **Re-booked**.
- Adding a mentor later: add a row to **Mentors** and have them share their calendar. No other change.
- Gmail sending limits for a Workspace account are far above what 15 mentors need.

---

# Booked sessions on the website

After sign-in, `/mentors/your-mentor` shows the startup its booked sessions ("2 of 3 booked",
date, time, Meet link). The site also hides the booking link once three sessions are booked,
and from 25 December 2026 (IST).

- **Limits:** `MAX_SESSIONS` and `BOOKING_CLOSES` in `functions/_lib/mentors.js`. Each booking page
  in Google Calendar should also end on 24 December (Scheduling window → Start and end dates),
  because a founder who kept the link could otherwise still book there.
- **Where the sessions come from:** `docs/apps-script/gsc_mentor_site_sync.gs`, installed on the
  Google account that owns the booking pages. Every 10 minutes it sends the booked sessions to
  `PUT /api/admin/bookings`, which stores them privately in R2 (`mentors/bookings.json`).
- **Secret:** the script sends `Authorization: Bearer <secret>`. Set `MENTOR_SYNC_SECRET` in
  Cloudflare Pages and the same value as the `GSC_SYNC_SECRET` script property
  (the admin secret also works).
- **Matching:** `bookingPages` in the allocation file maps each mentor id to the title of their
  booking page. A session is shown to a startup when its event title starts with its mentor's
  page title. Only the time and Meet link are returned; never who booked.
