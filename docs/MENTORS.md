# Mentors page (/mentors)

Founders see every mentor, filter by track, and tap **Book a slot**. That asks them to
sign in with the mobile number they applied with (OTP, the same sign-in as applications).
After sign-in the page shows their startup, their assigned mentor and the mentor's
Google Calendar booking link.

## What goes where

| What | Where | Public? |
| --- | --- | --- |
| Mentor profiles (id, name, role, company, bio, photo, tracks) | `lib/mentors.ts` | Yes, shown to everyone |
| Mentor photos | `public/media/mentors/` | Yes |
| Booking links and which startup gets which mentor | `mentors/allocations.json` in the R2 bucket bound as `DECKS` | **No**, only returned to the signed-in startup |

The GitHub repo is public, so never put booking links or allocations in the code.

## The allocation file

See `docs/mentor-allocations.example.json`.

- `bookingLinks`: mentor id (from `lib/mentors.ts`) → that mentor's Google Calendar
  appointment-schedule link. Use `""` while a link is not ready; the founder sees
  "Booking opens soon".
- `startups`: application number (`GSC27-XXXXXXXX`, from the admin export / Sheet) → mentor id.

## Uploading it

Either upload `mentors/allocations.json` to the `DECKS` R2 bucket in the Cloudflare dashboard,
or send it to the admin endpoint (it checks the file first):

```sh
curl -X PUT https://gsc.cars24.com/api/admin/mentors \
  -H "Authorization: Bearer $APPLICATION_ADMIN_SECRET" \
  -H "content-type: application/json" \
  --data @mentor-allocations.json
```

`GET` on the same URL with the same header shows what is live. Changes take effect at once;
no redeploy is needed.

## Messages founders can see

- Number not on any application: "We could not find an application from this mobile number."
- Applied but not in `startups`: "This page is for shortlisted startups."
- No allocation file yet: "Mentor allocations are not published yet."

## Local preview

`next dev` has no server functions. After a real OTP, the local page shows the first
mentor with the demo calendar link so the flow can be checked. The live site never does this.
