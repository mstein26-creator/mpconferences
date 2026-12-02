# MPConferences

Static site for Micropieces Conference Rooms, the meeting-space extension of Micropieces, LLC. It is plain HTML, CSS, JavaScript, and photographs. GitHub Pages serves the files from the root of `main`. There is no build step and no GitHub Action.

The only rental location is the Stafford office, 3619 Richmond Hwy #127, Stafford, VA 22554. Hours are Monday through Friday, 8:00 AM to 5:00 PM. Extended hours and weekend options are available at an additional cost. The footer and the location section link to [Micropieces, LLC](https://micropieces.com). The link opens in a new tab.

## Deploy

1. Create an empty GitHub repository.
2. Put these files at the root of `main` (this folder is already that layout).
3. In the repository settings, open Pages.
4. Set the source to **Deploy from a branch**, branch **main**, folder **/ (root)**.
5. Leave Actions off. Pages publishes the files as they are.
6. The `CNAME` file is `mpconferences.com`. Point that domain’s DNS at GitHub Pages, then confirm the custom domain in the Pages settings.

A `.nojekyll` file is included so GitHub does not run Jekyll over the site.

## Edit the site

Open the HTML files in any editor. There is no config file and nothing to compile.

| What | Where |
| --- | --- |
| Room names, prices, descriptions | `index.html`, the Spaces section |
| Photographs | `images/`. Keep the filenames, or change the `src` in the HTML to match a new file. |
| Booking form rooms | `book.html`, the Room `<select>`. Only The Suite and The Conference Room belong there. |
| Hours | Monday through Friday, 8:00 AM to 5:00 PM. Extended hours and weekend options are available at an additional cost. Overtime is $150 an hour for The Conference Room and $250 an hour for The Suite, with approval from the on-site manager. Written in `index.html` (location, policies, FAQ, footer, and the LocalBusiness structured data) and in `book.html`. |
| Rental policies | `index.html`, the Rental Policies section (`#policies`), also linked from the nav and footer. `book.html` has a short summary and a link beside the form. The FAQ matches these rules. |

Rental policies, in plain language:

- Confirmation: a request is not a booking. The date is reserved only after email or phone confirmation.
- Payment: payment in full is due when the booking is confirmed. After confirmation, Micropieces sends an invoice and payment instructions. Weekly rentals are paid in full before the first day. The site does not take payment. Accepted payment methods: Credit cards (via Square invoice), Zelle, Venmo, and wire transfer. No pay buttons, payment links, Zelle or Venmo handles, or bank details are on the site.
- Deposit: a $200 refundable deposit is required for every booking and is returned after the space is inspected.
- Cancellation: cancel 7 or more days before the start date for a full refund. Cancellations under 7 days, and no-shows, are charged in full. If Micropieces has to cancel, the renter gets a full refund or a new date.
- Hours and overtime: Monday through Friday, 8:00 AM to 5:00 PM. Extended hours and weekends cost extra. Reserved time includes setup and time to pick up after the group. Overtime must be approved by the on-site manager: $150 an hour for The Conference Room, $250 an hour for The Suite.
- Capacity: The Conference Room seats 16–20. The Suite holds up to 50. These are firm safety limits.
- Cleanup: please pick up after the group before leaving and put all trash in the trash cans provided. Micropieces handles the cleaning. The renter is responsible for damage beyond normal wear, which may be deducted from the $200 deposit.
- Food and drink: light refreshments and catered meals are welcome. The renter or caterer removes all food, supplies, and trash before leaving. No cooking appliances.
- Alcohol: not permitted.
- Wi-Fi and AV: included. Do not leave equipment overnight. Micropieces is not responsible for items left behind.
- Parking and conduct: park only in designated spaces and keep noise at a professional level.
- Liability: renters are responsible for any damage or injury caused by their group.

The public pages do not show a personal name, phone number, or email address. The Stafford address stays in the location section and the footer. Questions go to the booking form.

Current rates, also written in `index.html`:

- The Conference Room: 16–20 people, $250 for a half day (up to 4 hours), $400 a day, $1,500 a week
- The Suite: up to 50 people, $500 for a half day (up to 4 hours), $750 a day, $3,000 a week

`quantico.html` is the page for visitors coming from MCB Quantico. It does not state a drive time. The public contact on that page is ExecAssist@micropieces.com. The shared kitchen is described on the home page.

## Booking email

The form posts to [FormSubmit](https://formsubmit.co) at `https://formsubmit.co/Bstein@micropieces.com`.

- Subject: `New MPConferences booking request`
- Template: table
- Captcha: on
- After a successful send, the guest is sent to `https://mpconferences.com/thanks.html`

The first time a form is submitted, FormSubmit emails the address in the form action with an activation link. Confirm that message once. After that, requests arrive as email. Nothing is stored on this site, and the site does not take payment. Our Office Manager will follow up by phone or email. The form action is not shown on the page.

## Check it locally

From this folder:

```bash
python3 -m http.server 8941
```

Open `http://127.0.0.1:8941/`. The form will not deliver mail until the site is on the public `mpconferences.com` address and FormSubmit has been activated.
