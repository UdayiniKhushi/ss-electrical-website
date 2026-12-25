# SS Electrical and Communications Services

A five-page static business website built with HTML5, CSS3 and vanilla JavaScript. No build tools or frontend frameworks are required.

## Pages
- `index.html` — Home
- `about.html` — About the business
- `services.html` — Service enquiry categories (not a verified service catalogue)
- `gallery.html` — Illustrative stock photography with lightbox
- `contact.html` — Contact details, map and validated enquiry form

## Run locally
Open `index.html` in a browser, or run a local server from this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel
1. Push the contents of this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Select **Other** as the framework preset.
4. Leave the build command empty. The project is static and the root directory should contain `index.html`.
5. Deploy.

## Important before public launch
- The Unsplash photographs are illustrative stock images, not photographs of the business or completed customer projects. Replace them with approved business images when available. The image URLs require an internet connection.
- Confirm the public email address `ssecsam@gmail.com` with the business.
- Confirm the address and phone number are still correct.
- The services page deliberately presents enquiry categories, not confirmed services. Ask the business to approve its actual service list before publishing claims.
- Confirm licensing, insurance, qualifications, operating hours, service area, team details and any guarantees directly with the business before adding them.
- The map and Google Fonts require an internet connection.

## Contact form limitation
The form validates the fields in the browser and opens a pre-filled email using `mailto:`. It does not transmit or store enquiries on a server. For direct form submission, connect a form provider or build a backend endpoint and update the form accordingly.

## Content source
Business name, category, address and phone details were supplied from the business listing in the assignment context. Stock photography is used only as illustrative imagery.

## Check before launch
- Photos load from Unsplash and have not been visually verified. Open every page and replace any that are irrelevant; store finals in assets/images.
- Confirm services, licence, experience, hours, service suburbs and the public email address with the owner.
- The enquiry form opens the visitor's email app. Direct delivery needs a backend or form service.
