# Wild West Websites — website source

A lightweight, three-page website for Wild West Websites. It uses plain HTML, CSS, and JavaScript, so there is no framework build step, package manager, or hosting-provider lock-in.

## Project files

```text
wild-west-websites/
├── index.html              Homepage and contact form
├── about.html              About page (contains personal-detail placeholders)
├── pricing.html            Professional Website Package details
├── styles.css              Shared responsive styles and visual system
├── script.js               Mobile navigation, shared details, email form
├── site-config.js          The main place to edit phone, email, and pricing
├── assets/
│   ├── favicon.svg         Browser tab icon
│   ├── social-preview.svg  Social sharing graphic
│   └── texture.svg         Subtle decorative topographic pattern
└── README.md               Setup and launch instructions
```

## Run the site locally

1. Download and unzip the project.
2. Open the `wild-west-websites` folder.
3. Start a simple local web server in that folder. If Python is installed, open Terminal / Command Prompt there and run:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.
5. To stop the server, return to the terminal and press `Ctrl+C`.

You can open `index.html` directly, but running a local server is a better way to test the pages as they will behave when hosted.

## Update your business information

Open `site-config.js` in a text editor. It is the single source for the phone number, email, and displayed package prices.

- `phoneDisplay`: The number visitors see.
- `phoneLink`: The number used by the click-to-call links. Include the country code; for example `+13035550123`.
- `email`: The email address visitors see.
- `emailLink`: The email address used by email links and the contact form.
- `setupPrice` and `monthlyPrice`: The two displayed prices.

Keep the visible phone number and phone link in sync, and do the same for the email values.

## Update your personal details and content

- In `about.html`, replace the portrait placeholder with a real photo and replace the highlighted note with your name and a short, truthful introduction.
- Update the owner/about copy to explain why you started the business and what makes your approach personal. Do not publish the placeholder note.
- In `index.html`, edit the two demo examples only if you want to change their fictional business types. Keep the "Demo concept" labels unless you replace them with genuine client work and have permission to show it.
- Change text directly in the relevant `.html` file. The same header, navigation, footer, and styles are shared visually across all three pages.
- Replace the canonical URLs and Open Graph URLs in the `<head>` of all three pages once your domain is live. The current `https://www.example.com/` values are placeholders.
- Replace the `og:image` URL with the full URL to `assets/social-preview.svg` on your live domain.
- Replace the sample contact values in the JSON-LD structured data in `index.html` after updating your actual phone and email. Ensure the URL matches your live domain.

## Contact form behavior (important)

The homepage contact form is currently a static-site form. It validates required fields and then opens a prefilled email draft in the visitor's default email application. It does **not** send the form directly, store submissions, or provide a server-side inbox. This avoids requiring a backend or locking you into a hosting company, but some visitors may not have an email app configured.

Before launch, update `site-config.js` with your real email. If you want submissions to arrive directly in an inbox without relying on the visitor's email app, connect the form to a form-processing service or add a small server-side endpoint with your hosting provider. That integration requires a provider/account and should be configured and tested before advertising the site.

## GitHub upload

1. Create a GitHub account if you do not already have one.
2. Create a new repository, for example `wild-west-websites`. For a public business website, a public repository is convenient, but a private repository also works.
3. On the repository page, choose **Add file → Upload files**.
4. Upload the contents of this project folder (the files and the `assets` folder; do not upload only the ZIP file).
5. Commit the upload. Your source code will now be stored in GitHub.

Alternatively, install Git and run these commands from inside the project folder after creating an empty repository on GitHub:

```bash
git init
git add .
git commit -m "Build Wild West Websites site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/wild-west-websites.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and use the repository URL GitHub provides.

## Deploy to conventional paid hosting

This project is static HTML/CSS/JS. It can run on ordinary web hosting with no Node.js process or database.

1. Purchase a hosting plan that supports static files (or standard Apache/Nginx web hosting).
2. Connect by the host's file manager or SFTP client.
3. Open the web root. It is commonly named `public_html`, `www`, or `htdocs`.
4. Upload `index.html`, `about.html`, `pricing.html`, `styles.css`, `script.js`, `site-config.js`, and the complete `assets` folder into that web root.
5. Visit the temporary hosting URL and test each page, mobile navigation, phone link, email link, and the contact form.
6. After the domain is connected, replace the placeholder canonical and social URLs with your actual domain and test again.

You do not need to run `npm install`, build the site, or configure a database.

## Connect your domain

1. Buy a domain from a domain registrar.
2. In the hosting dashboard, add the domain to your hosting account and follow its instructions for connecting DNS.
3. At your domain registrar, update the nameservers or DNS records exactly as your hosting company specifies. Do not guess these values; they are provider-specific.
4. Enable the host's SSL certificate (HTTPS) and set the preferred version of the domain (with or without `www`) to redirect to the other version.
5. Update the canonical and Open Graph URLs in all three HTML files to use the final preferred HTTPS domain.
6. Test `https://yourdomain.com`, `https://www.yourdomain.com` (as applicable), and all page links.

## Before launch checklist

- [ ] Replace all placeholder phone and email details in `site-config.js`.
- [ ] Add your name, real photo, and truthful personal introduction on `about.html`.
- [ ] Decide the exact page count and content scope included in the $899 starting package.
- [ ] Write down what the $99/month support includes (such as update limits and response expectations).
- [ ] Confirm how domain registration, renewals, and ownership will be handled, and whether those costs are separate.
- [ ] Decide how the contact form should be delivered. The current version opens the visitor's email app; direct inbox delivery needs a form endpoint or server-side integration.
- [ ] Replace `example.com` canonical and social URLs with your live domain.
- [ ] Update the JSON-LD sample phone, email, and URL.
- [ ] Confirm any content, image, third-party, booking, ordering, ecommerce, or integration work that is outside the starting package.
- [ ] Review all copy for accuracy and proofread your contact details.
- [ ] Test on a phone and a desktop browser, including keyboard navigation.
- [ ] Verify the SSL certificate is active and every page loads over HTTPS.
- [ ] Keep the fictional concept previews labeled until you have actual portfolio projects and permission to display them.

## Technical choices

- **HTML:** semantic, easy-to-edit page content and SEO metadata.
- **CSS:** one shared responsive stylesheet, without a framework dependency.
- **JavaScript:** small progressive enhancement for shared contact details, the mobile menu, and the static contact-form email draft.
- **SVG assets:** crisp, lightweight branding and illustrations without large stock-photo downloads.

Google Fonts are loaded externally for the Fraunces and DM Sans typefaces; if that service is unavailable, Georgia and Arial system fallbacks are defined. No proprietary CMS, database, paid JavaScript framework, or platform-specific hosting feature is required.
