# PickleDock website

Static site for PickleDock, a 3D-printed ball holder that clamps onto a sports wheelchair.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `pickledock`).
2. Upload everything in this folder to the repository root. Keep the folder structure as is.
3. In the repo, open **Settings > Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
5. After a minute the site is live at `https://YOUR-USERNAME.github.io/pickledock/`.

## What's inside

```
index.html          page content
404.html            the page people see if a link is broken
style.css           all styling (light and dark mode); colors, type, spacing and motion are tokens at the top
script.js           menu, fit guide, buy form, lightbox, scroll effects
thanks.html         the page Stripe sends buyers to after they pay
viewer.js           interactive 3D model (three.js, loaded from a CDN)
assets/img/         photos, renders, logo, favicon
assets/models/      lightweight STL files used by the 3D viewer
downloads/          v6 print files (cup, four clamps, and a zip of all of them)
.nojekyll           tells GitHub Pages to serve files as-is
```

## Selling ready-made docks

The "Buy" section (`#buy` in `index.html`) lets people pick a clamp size and color. What the button does depends on one line at the top of the buy code in `script.js`:

```js
const STRIPE_PAYMENT_LINK = '';
```

- **Empty (now):** the button opens an email to you with the size, color and a spot for their address already filled in. You reply with how to pay.
- **With a Stripe Payment Link:** the button sends them to Stripe checkout for $20. The size and color they picked show up on the payment in your Stripe dashboard as the "client reference ID" (for example `1in_blue`).

To set up the Stripe link:

1. Make a Stripe account at stripe.com. You must be 18 to own one, so a parent may need to open it and add you.
2. In the Stripe dashboard go to **Product catalog > Add product**: name "PickleDock", price $20.00 USD, one-time.
3. Go to **Payment Links > New**, pick that product, and turn on:
   - **Let customers adjust quantity**
   - **Collect customers' addresses > Shipping addresses**, United States only
   - **After payment > Don't show confirmation page > Redirect** to `https://trypickledock.com/thanks.html`
4. Copy the link (it starts with `https://buy.stripe.com/`) and paste it between the quotes in `script.js`.

To change the colors on offer, edit the `buy-color` radio buttons in `index.html` (`--c` is the swatch color). Sizes are the `buy-size` buttons.

## Common edits

- **Text:** everything is in `index.html`. Search for the sentence you want to change.
- **New print files:** put the STLs in `downloads/`, update the links in the "Get the files" section and the `data-file` paths in the fit guide, and rebuild `PickleDock_v6_all_parts.zip`.
- **Contact email:** search `index.html`, `script.js` and `thanks.html` for `soroush@trypickledock.com`.
- **New video:** swap the video ID in the YouTube embed (`/embed/VIDEO_ID`) and update the small label above the heading (`Update 2 · November 2026`).
- **FAQ:** each question is a `<details>` block in `index.html`. If you change one, change the matching entry in the `application/ld+json` block near the bottom too.
- **Colors:** the variables at the top of `style.css`.

The 3D viewer needs to be opened through a web server (GitHub Pages counts). Opening `index.html` straight from your computer may block the model from loading, but everything else will work.
