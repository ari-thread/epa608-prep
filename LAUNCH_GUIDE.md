# Launch guide — 608 Field Prep

## 1. Test locally

From this folder, run:

~~~bash
python3 -m http.server 8000
~~~

Open http://localhost:8000. Select **Unlock Pro** and enter the offline preview key:

~~~text
EPA608-DEMO-2027
~~~

This key works only on localhost, 127.0.0.1, or a page opened directly from disk, as long as `demo.localOnly` remains `true`. Leave that setting unchanged for public deployment.

Run the automated checks with `python3 test_app.py` (Python 3 and Node.js required).

## 2. Payments — Stripe, $0 upfront

Current configuration: `config.js` uses `provider: "stripe"`.

- Product: **EPA 608 Exam Prep 2027 – Pro**, `prod_VtsrgnrRVjAo9d`
- Price: **$19.00 USD**, one-time, `price_1Us56BIOhZqXcXBd1jQUN2Wo`
- Payment Link: `plink_1Us56EIOhZqXcXBdwxhkjXTi`, https://buy.stripe.com/4gM3cw7wO0AF73KgqHcIE00
- Mode: live, in the owner's connected Stripe account.

On the public site, **Unlock Pro** opens a dialog with the Stripe Payment Link and a link to restore a purchase on this device. Locally, the dialog also offers the offline preview key. Keep the local preview setting unchanged.

Stripe should redirect the buyer to `https://FINAL-SITE/unlock.html?session_id={CHECKOUT_SESSION_ID}`. That page sends the `cs_` session ID to the license service at `https://license.608fieldprep.com`, which verifies the payment with Stripe and returns a signed license. The browser saves that license and preserves study progress. Buyers can restore on another device at `unlock.html` using their checkout email and the last 4 digits of their card, or their email and checkout code.

Until the final hosting URL is known, the Payment Link uses Stripe's default confirmation page. **Do not share the payment link before setting the redirect**, because buyers would not be returned to the app automatically.

The license service (public repository `ari-thread/ari-license`) verifies payment, product, refunds, and disputes with Stripe. Previously verified licenses remain usable offline. Stripe issues no license keys. Automatic tax is not enabled on this Payment Link; the seller is responsible for any sales tax unless Managed Payments is activated.

Never put secret payment API keys in these files. Stripe charges transaction fees when a sale occurs. The automated tests simulate the redirect and do not make a purchase.

**Static-site limitation:** all question data is delivered to the browser, and Pro access is enforced in the browser. A technically skilled visitor could bypass this gate. Preventing that would require a server that stores and releases paid questions.

### Alternative providers

Gumroad and Lemon Squeezy license-key flows remain available.

- **Gumroad:** Enable license keys for a $19 one-time product. Set `provider` to `"gumroad"` and fill in `gumroad.checkoutUrl` and `gumroad.productId` in `config.js`.
- **Lemon Squeezy:** Enable license keys for a $19 one-time product. Set `provider` to `"lemonsqueezy"` and fill in `lemonsqueezy.checkoutUrl`, `storeId`, and `productId`.

## 3. Deploy for $0

The source and built files are stored in the public repository https://github.com/ari-thread/epa608-prep. Do not enable GitHub Pages for this commercial site; GitHub Pages terms do not allow running an online store. Use Cloudflare Pages instead.

1. In Cloudflare, open Workers & Pages and create a Pages project on the free plan.
2. Upload the contents of the generated `deploy/` folder using Direct Upload, or connect the GitHub repository with build command `python3 build_deploy.py` and output directory `deploy/`.
3. Copy the public HTTPS URL assigned by Cloudflare, such as `https://your-project.pages.dev/`.
4. Update the canonical URL and rebuild:

~~~bash
python3 set_site_url.py https://YOUR-ACTUAL-SITE/
python3 build_deploy.py
~~~

5. Commit and push the changed files to GitHub. For Direct Upload, upload `deploy/` again. The initial sitemap uses `https://example.com/` as a placeholder.
6. In Stripe, open Payment Links and edit payment link `plink_1Us56EIOhZqXcXBdwxhkjXTi`. Set the after-payment behavior to redirect to:

~~~text
https://YOUR-ACTUAL-SITE/unlock.html?session_id={CHECKOUT_SESSION_ID}
~~~

Keep `{CHECKOUT_SESSION_ID}` literal; Stripe replaces it with the buyer's session ID. Through the Stripe API this is POST `/v1/payment_links/plink_1Us56EIOhZqXcXBdwxhkjXTi` with `after_completion[type]=redirect` and `after_completion[redirect][url]` set to that URL. Updating the existing link keeps the same payment URL.

All asset paths are relative, so the app also works under a subpath.

After deployment, open the public site on a phone, take the diagnostic, and check that **Unlock Pro** opens the correct Payment Link. Submit `sitemap.xml` in Google Search Console.

The app caches files for offline use. It tries the network first, so updates appear when the visitor is online.

## 4. Organic distribution

### Search pages

The included pages target specific searches:

| Page | Target search |
|---|---|
| `index.html` | 2027 EPA 608 practice test, EPA 608 Universal |
| `core-practice.html` | EPA 608 Core practice test |
| `type-1-practice.html` | EPA 608 Type 1 practice test |
| `type-2-practice.html` | EPA 608 Type 2 practice test |
| `type-3-practice.html` | EPA 608 Type 3 practice test |
| `a2l-refrigerants.html` | R-454B R-32 A2L EPA 608 |

Use these pages as the links you share when someone asks about a specific section. Check Search Console after a few weeks and improve the pages that receive impressions but few clicks.

### Helpful community posts

1. **Week 1 — answer existing questions.** Look on r/HVAC, r/HVAC_TIPS, r/refrigeration, and HVAC apprentice forums for questions about the 2027 exam, recovery levels, or A2L cylinders. Write a complete answer in the post itself. Add a link only if it directly helps and the community allows it.
2. **Week 1 — share a free resource.** If the subreddit permits resource sharing, post the free cheat sheet and disclose that you made the site. Example:
   > I put together a free printable EPA 608 cheat sheet for the 2027 exam: recovery levels, Section 608 and AIM Act leak thresholds, and A2L cylinder rules. The site also has a free 20-question diagnostic. I made it, and there's an optional paid version. If you spot an error, tell me and I'll correct it.
3. **Week 2 — contact trade schools.** Email or speak with HVAC instructors. Offer the printable cheat sheet and free diagnostic for classroom use. Ask whether they want a 10-minute explanation; do not send repeated follow-ups.
4. **Week 3 — publish useful corrections.** Write short posts explaining distinctions such as 50 lb Section 608 versus 15 lb AIM Act leak rules, or why 17/25 fails. Mention that ESCO has said AIM Act regulations themselves are not on the revised exam.
5. **Ongoing — collect feedback.** Keep a simple list of reported errors, verify each against the CFR or the relevant standard, and update the question bank.

Follow each community's self-promotion rules. Avoid duplicate posts, unsolicited direct messages, fake testimonials, and posting the same link across many threads.

## Content notes

- Regulations were checked against the eCFR on December 26, 2026.
- Questions are original practice material, not official EPA or ESCO exam questions.
- AIM Act questions are labeled as supplemental and excluded from timed mock exams because ESCO stated that AIM Act regulatory requirements will not appear on the revised Section 608 exam.
- The 30-minute section timer and 120-minute Universal timer are practice defaults, not claimed official limits. Change them in `config.js` if needed.
- This product does not issue EPA certification.

## Paid cheat sheet downloads

The paid PDF and the random tokens for its path and the post-purchase download page are stored only in the ignored local `private-downloads/` folder. Keep a secure backup of this folder and preserve its tokens across deployments.

- `private-downloads/608-609-cheat-sheet.pdf`: the paid PDF.
- `private-downloads/paths.json`: JSON with two different 64-character lowercase hexadecimal values, `pdf_token` and `download_page_token`. Generate each with Python's `secrets.token_hex(32)`.

`python3 build_deploy.py` copies the PDF into the generated deployment and replaces the placeholders in `cheat-sheet/download.html` only in the deployed page. The generated private files in `deploy/` are also ignored by Git. Never force-add any of them. Stripe should redirect after purchase to `https://608fieldprep.com/cheat-sheet/thanks-<download_page_token>`.

A fresh clone without `private-downloads/` still builds, with an unavailable message instead of a download. Deploy production only from a checkout that has the private folder.
