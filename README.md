# Kerala Ayurveda Clinic — GitHub Pages export

This static export is based on the deployed Version 5 website. It preserves the clinic information, clinical content, treatments, prices, translations, appointment flows, and images. The export is separate from the existing ChatGPT-hosted site.

## File layout

```
index.html
styles.css
app.js
.nojekyll
README.md
assets/
  clinic-card.webp
  hero.png
  therapy-photos.webp
tests/
  functional-qa.cjs
```

There is no application server, dependency installation, package manager, or build command. All images, CSS, and JavaScript are referenced relative to the website directory.

## Future GitHub Pages setup

1. Extract the ZIP. In your intended GitHub repository, place the extracted files and folders at the root (not inside an extra wrapper directory).
2. Configure GitHub Pages to publish the repository root from your chosen branch, or copy the same files to your chosen publishing folder.
3. Open the actual Pages URL provided by GitHub. For project sites, use the repository URL with its trailing slash, such as `https://example.github.io/kerala-ayurveda/`. This is an example only, not an actual deployment.
4. Confirm all sections, layout, both language modes, the appointment flow, and the footer share link in the published browser.

The footer automatically displays and copies the current site's directory URL, keeping any project path and omitting `index.html`, query strings, and section fragments. If opened directly as a local file, the copy control is disabled; the site has no public URL in that case.

## Verification

From the extracted directory, run these optional checks with Node.js 18 or newer:

```sh
node --check app.js
node tests/functional-qa.cjs
```

The included test suite simulates the browser DOM, clipboard and external app handoffs. It uses fictional data, checks the exact contact destinations and appointment validation, and never sends messages or makes bookings. It tests root, project-path and nested hosting URLs and local-file behavior. It is not a real-device or browser rendering test.

## Limitations

- This is a static information and appointment-request website. The form prepares WhatsApp/email drafts and needs the visitor's app and clinic confirmation; there is no live booking database or real-time availability.
- The map link searches the approximate area; no verified clinic pin is included.
- Actual browser/device rendering, clipboard permissions, installed email/WhatsApp app behavior and GitHub Pages deployment have not been tested.
- Before public use, have the clinic's qualified medical professional review the previously flagged clinical claims and safety guidance, including those visible in the original promotional images.

No Git credentials, ChatGPT hosting configuration, repository history, access tokens, private patient data, or actual appointment records are included. The public clinic contact details are intentionally included.
