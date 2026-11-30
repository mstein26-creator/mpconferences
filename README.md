# MPConferences

Static site for Micropieces Conference Rooms, the meeting-space extension of Micropieces, LLC. It is plain HTML, CSS, JavaScript, and photographs. GitHub Pages serves the files from the root of `main`. There is no build step and no GitHub Action.

The only rental location is the Stafford office, 3619 Richmond Hwy #127, Stafford, VA 22554. Hours are Monday through Friday, 8:00 AM to 5:00 PM. Extended hours and weekend options are available at an additional cost.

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
| Hours | Monday through Friday, 8:00 AM to 5:00 PM. Extended hours and weekend options are available at an additional cost. Written in `index.html` (location, FAQ, footer, and the LocalBusiness structured data) and in `book.html` (the form, the aside, and the footer). |
| House rules | `index.html`, the FAQ. The wording is plain on purpose. Replace a paragraph when a written policy exists. HTML comments in that file mark the spots. |
| Phone, email, address | Header, contact section, footer, and the form’s aside. |

Current rates, also written in `index.html`:

- The Conference Room: 16–20 people, $400 a day, $1,500 a week
- The Suite: up to 50 people, $750 a day, $3,000 a week

## Booking email

The form posts to [FormSubmit](https://formsubmit.co) at `https://formsubmit.co/Bstein@micropieces.com`.

- Subject: `New MPConferences booking request`
- Template: table
- Captcha: on
- After a successful send, the guest is sent to `https://mpconferences.com/thanks.html`

The first time a form is submitted, FormSubmit emails Bstein@micropieces.com with an activation link. Confirm that message once. After that, requests arrive as email. Nothing is stored on this site, and the site does not take payment. Bradley Stein confirms each request by email or phone.

## Check it locally

From this folder:

```bash
python3 -m http.server 8941
```

Open `http://127.0.0.1:8941/`. The form will not deliver mail until the site is on the public `mpconferences.com` address and FormSubmit has been activated.
