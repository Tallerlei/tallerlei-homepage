# Tallerlei homepage

Personal homepage for Matthias Tallarek at [tallerlei.de](https://tallerlei.de/).

The site is a minimal, responsive Angular application with:

- three live personal products: Finsterwalde Discgolf, Kleinanzeigen Deals and Storyforge,
  plus a Portfolio Analyzer concept;
- a concise professional profile aligned with LinkedIn;
- a practical AI and workflow-automation focus;
- a small clubs and teams section;
- static fallback content for crawlers and users without JavaScript;
- canonical, Open Graph, Schema.org, sitemap and `robots.txt` metadata;
- an `llms.txt` file for machine-readable project and profile context.

## Development

```bash
npm ci
npm start
```

Open `http://localhost:4200/`.

## Production

```bash
npm run build
```

Deploy the contents of `dist/tallerlei-homepage/browser` to the document root of `tallerlei.de`.

## Automatic deployment

Every push to `main` runs tests and a production build, then mirrors the built
site to the `tallerlei.de` document root over FTPS.

Configure these GitHub repository secrets under **Settings → Secrets and
variables → Actions**:

```text
FTP_SERVER       kasserver hostname, for example w0XXXXXX.kasserver.com
FTP_USERNAME     FTP account name
FTP_PASSWORD     FTP account password
FTP_SERVER_DIR   Dedicated absolute document root, with trailing slash
```

Example for `FTP_SERVER_DIR`: `/tallerlei.de/`. The exact path must match the
document root assigned to `tallerlei.de` in KAS. Do not use the FTP account root.

The workflow is defined in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). It uses
certificate-checked FTPS and deletes remote files that are no longer part of
the build, so the target directory must be dedicated exclusively to this site.

No analytics, cookies or remote fonts are used by the site.
