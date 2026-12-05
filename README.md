# Ameena Nuha Portfolio

A responsive, no-build static portfolio made with HTML, CSS and vanilla JavaScript.

## Run locally

Open index.html in a current browser, or serve the folder locally:

    cd ameena-nuha-portfolio
    python -m http.server 8000

Then visit http://localhost:8000.

## Deploy

### Vercel

1. Put this folder in a GitHub repository.
2. Import the repository into Vercel.
3. Set the project root to this folder.
4. Choose Other as the framework preset. Leave the build command blank and use . as the output directory.
5. Deploy. The root index.html is the entry page.

### GitHub Pages

Publish this folder from the repository root on the branch selected in the repository's Pages settings. Keep the assets folder beside index.html.

## Included files

- index.html — page sections and metadata.
- styles.css — responsive visual design, animation and reduced-motion rules.
- script.js — scrolling effects, project cards and filters, typing intro, certificate details, navigation and ambient canvas.
- assets/ameena-nuha.jpeg — supplied portrait.
- assets/Ameena_Nuha_Cv.pdf — supplied CV; the homepage button opens it in a new tab.

No package install or external JavaScript library is needed.

## Before publishing

- The project cards link to all 11 repositories. Repository readmes and project files were checked where available. The site marks the fitness project as ongoing, LandScope and EV SmartCharge AI as prototypes, and the first web project as a learning project. Other cards use the status supported by the supplied CV, project brief or repository description.
- Live demo links are shown for the User Profile Card Generator and Personal Portfolio.
- The certificate section lists the titles in the supplied CV. Certificate scans were not included, so the cards open a note rather than claiming to show certificate images.
- The resume button already opens assets/Ameena_Nuha_Cv.pdf. Replace that file to update the CV.
- The contact form stays disabled until a submission service is configured. To enable it, add a public form endpoint to window.PORTFOLIO_FORM_ENDPOINT in script.js. Do not put secret API keys in browser code.
- The page includes the email address and phone number shown on the supplied CV. Remove those links from index.html if they should not appear on a public site.

## Content updates

Project cards and certificate records are near the top of script.js. Project links, technology tags and descriptions should be updated there. The page avoids numerical skill ratings and project results that were not supplied.
