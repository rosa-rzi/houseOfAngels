# House of Angels Daycare — houseofangels.ca

Website for **House of Angels Daycare**, a licensed family daycare at 7610 Dow Ave, Burnaby BC.
It is a rebuild of the old WordPress.com site (houseofangels00.wordpress.com) as a plain static site:
HTML, CSS, and a little JavaScript. There is no build step and nothing to install, so any free static host can serve it.

## Structure

```
index.html            Home (hero, our space, about, team, reviews, our angels)
about/index.html      About (philosophy, daycare, staff)
program/index.html    Program (learning circle, arts & crafts, outdoor play, field trips, snacks)
gallery/index.html    Photo gallery with click-to-enlarge viewer
contact-us/index.html Contact details, map, and contact form
404.html              "Page not found" page
css/style.css         All styles (angel palette: halo blue, golden yellow, rosy red, meadow green; Fredoka + Nunito)
js/main.js            Mobile menu, gallery viewer, contact form
images/               Photos and the angel logo (logo.png); gallery photos live in images/gallery/
CNAME                 Custom domain for GitHub Pages (houseofangels.ca)
vercel.json           Settings for Vercel
robots.txt, sitemap.xml
```

## Editing the site

* **Text:** open the page's `index.html` on GitHub, click the pencil icon, edit, then click **Commit changes**.
  The live site updates automatically within a minute or two.
* **Add a gallery photo:** upload it to `images/gallery/` (e.g. `12.jpg`). In `gallery/index.html`, copy one
  `<button …><img …></button>` line, then change the file name and the `alt` description.
  Keep photos under about 1400px wide so the site stays fast.
* **Preview locally (optional):** run `python3 -m http.server` in this folder and open http://localhost:8000.

## Contact form

Messages from the Contact Us page are emailed to `houseofangels_bby@hotmail.com` through
[FormSubmit](https://formsubmit.co), a free service that needs no account or password.

* **One-time activation:** the very first message sent from the form triggers an email from FormSubmit
  to houseofangels_bby@hotmail.com. Open it and click **Activate Form**. Check the Junk folder if it doesn't arrive.
  Until then, messages are not delivered.
* Replies go straight to the parent: the sender's email is set as the reply-to address.
* A hidden "honeypot" field filters out most spam bots.
* **To change the receiving email:** in `contact-us/index.html`, edit the address at the end of the form's `action`
  (and in `js/main.js`), commit, then activate again from the new inbox.
* **Optional:** FormSubmit's activation email gives you a random alias string. If you put that alias in the form's `action` in place of the email
  address, the address no longer appears in the page code.

---

## Free hosting options

| Host | Free tier | Custom domain + HTTPS | Notes |
|---|---|---|---|
| **Vercel** (recommended) | Hobby plan | Yes, free SSL | Deploys automatically on every GitHub commit, with preview links. The Hobby plan is for non-commercial use, so check Vercel's terms for a business site. |
| **Cloudflare Pages** | Unlimited bandwidth | Yes, free SSL | Very fast in Canada. The free plan allows commercial use, which makes it the best fit for a business. |
| **Netlify** | Free starter plan | Yes, free SSL | Includes built-in form handling (100 submissions a month), so you would not need Formspree. |
| **GitHub Pages** | Free for public repos | Yes, free SSL | Simplest option, with no extra account. The `CNAME` file is already included. |

Since this is a business website, **Cloudflare Pages** or **GitHub Pages** are the safest free choices. Vercel also works well;
its Hobby plan is officially for personal, non-commercial projects.

### Deploy on Vercel

1. Sign in at <https://vercel.com> with your GitHub account.
2. Click **Add New → Project**, choose this repository, and click **Deploy**. Leave Framework as "Other" and the build settings empty.
3. Open **Project → Settings → Domains**, and add `houseofangels.ca` and `www.houseofangels.ca`.
4. Add the DNS records below at your domain registrar.

### Deploy on Cloudflare Pages

1. Go to <https://dash.cloudflare.com>, then **Workers & Pages → Create → Pages → Connect to Git**, and pick this repository.
2. Leave Build command empty and set Build output directory to `/`. Click **Save and Deploy**.
3. Open **Custom domains** and add `houseofangels.ca`. If the domain's DNS is on Cloudflare, the records are created for you.

### Deploy on GitHub Pages

1. In the repository, go to **Settings → Pages**. Under Source, choose **Deploy from a branch**, then `main` and `/ (root)`.
2. The custom domain `houseofangels.ca` is read from the `CNAME` file. Once DNS is working, tick **Enforce HTTPS**.

---

## DNS records for houseofangels.ca

Add these at the company where `houseofangels.ca` is registered (e.g. GoDaddy, Namecheap, Porkbun, CIRA registrar).
First delete any existing `A`, `AAAA` or `CNAME` records for `@` and `www`. Use **one** set only:

**Vercel**

| Type | Name / Host | Value |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

**GitHub Pages**

| Type | Name / Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<your-github-username>.github.io` |

**Cloudflare Pages / Netlify:** add the domain in their dashboard, and they will show you exactly which records to use.

Notes:
* Do **not** change `MX` records, because those control email.
* DNS changes usually take effect within an hour, and occasionally up to 48 hours.
* Vercel's dashboard always shows the current recommended values. If they differ from the table above, use the dashboard's.
* After the new site is live, you can point the old WordPress.com site to the new domain or make it private.
