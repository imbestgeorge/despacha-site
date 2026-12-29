# Despacha

Public website for the Despacha Chrome extension, in European Portuguese. Astro builds static HTML, CSS and JavaScript. The form and Gmail examples use fictional data. The site has no sign-in, analytics, backend or checkout of its own.

| Page | Path |
| --- | --- |
| Homepage | `/` |
| Privacy policy | `/privacidade/` |
| Chrome permission explanations | `/privacidade/#permissoes` |
| Google API and Gmail disclosures | `/privacidade/#google` |
| Terms of service | `/termos/` |
| Purchases and refunds | `/termos/#compra` and `/termos/#reembolsos` |

## Local setup

Use Node.js 24 and npm. From the project root run the following commands.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:4321/). Run `npm test` to build and check the pages, assets, internal links, store links and permission disclosures. Run `npm run preview` to inspect the production build. The generated files are in `dist/`.

## GitHub and Vercel

1. Publish the contents of the repository to GitHub. Include the lockfile, project configuration and the blank `.env.example`. Leave `.env.local`, build output, installed dependencies, screenshots and ZIP archives out of Git. If uploading through the GitHub website, extract the source archive first and upload its contents. Check the [email used for commits](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address) if you want to keep your personal address private.
2. In Vercel, import the GitHub repository. Use the directory containing `package.json` as the root. The [Astro preset](https://vercel.com/docs/frameworks/frontend/astro) uses `npm run build` and outputs `dist`.
3. Configure the [Vercel environment variables](https://vercel.com/docs/environment-variables) below. Redeploy after changing them.
4. Check the public pages before entering the homepage, privacy and terms URLs in the Chrome Web Store and Google OAuth settings.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SUPPORT_EMAIL` | Set the support inbox before launch. The address appears in public HTML and contact links. With no value, the site directs users to “Contacte-nos” in the extension. |
| `PUBLIC_CHROME_EXTENSION_ID` | Once published, enter the 32-letter Chrome Web Store item ID. Otherwise the buttons open a store search and the site displays “Em breve”. |
| `SITE_URL` | Optional HTTPS origin for a custom domain. The build falls back to `VERCEL_PROJECT_PRODUCTION_URL` for canonical and social links. |

For local testing, keep the public settings in an ignored `.env.local` file. Never put backend credentials or private keys in the website or its build environment. The website has no direct connection to the extension API or payment provider.

## Review before launch

Review the following items before publishing legal notices or offering Pro.

- Complete the controller and seller identification, business address and contact information, including applicable [pre-contract disclosures](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2014-73222992-73219272) and consumer dispute resolution details.
- Confirm the [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=pt) grounds and actual handling of optional health information, automatic portal preferences, service logs, international transfers, retention, backups and deletion, including any historical Neon snapshot.
- Verify that support can handle account deletion and refund requests. Check the actual Stripe sale terms, consumer withdrawal flow, tax setup and the lifetime Pro commitment.
- Confirm that the published extension and its disclosures match the [Chrome Web Store Limited Use policy](https://developer.chrome.com/docs/webstore/program-policies/limited-use) and [Google Workspace user data policy](https://developers.google.com/workspace/workspace-api-user-data-developer-policy). Publishing the site does not complete OAuth or Chrome Web Store review.

The public settings are read in `src/site.ts`. Edit the legal content in `src/pages/privacidade.astro` and `src/pages/termos.astro`. Update the displayed review date and corresponding HTML date when the policies change.

## Assets

Despacha artwork and the example portal logos are local copies from the supplied extension project. The logos belong to their respective owners and identify compatible sites. Inter is self-hosted using Fontsource. Icons are from Lucide.
