# Deployment to tallerlei.de

The canonical deployment workflow is
[`deploy.yml`](.github/workflows/deploy.yml). Every push to `main`:

1. installs the locked dependencies;
2. runs the Angular unit tests;
3. creates the production build;
4. verifies that the crawl assets are present;
5. mirrors `dist/tallerlei-homepage/browser/` to the configured All-Inkl document
   root over certificate-checked FTPS.

The workflow can also be started manually from the Actions tab.

## Required GitHub repository secrets

In the homepage repository, open **Settings → Secrets and variables → Actions**
and configure:

```text
FTP_SERVER
FTP_USERNAME
FTP_PASSWORD
FTP_SERVER_DIR
```

- `FTP_SERVER` is the KAS server hostname only, without `ftp://`.
- `FTP_USERNAME` and `FTP_PASSWORD` are the credentials for the FTP account
  allowed to access the `tallerlei.de` document root.
- `FTP_SERVER_DIR` is the dedicated absolute remote path for the site and must
  end in `/`, for example `/tallerlei.de/`.

Use the exact document root shown for `tallerlei.de` in KAS. Do not configure
the FTP account root or a directory containing other sites, because deployment
uses `lftp mirror --delete`.

## First deployment

After committing and pushing the homepage:

1. Open the repository's **Actions** tab.
2. Confirm the workflow **Deploy to tallerlei.de** succeeds.
3. Open `https://tallerlei.de/` and check `/robots.txt`, `/sitemap.xml` and
   `/llms.txt`.

The Discgolf API and its MySQL configuration are separate from this workflow.
The homepage deployment must target only the `tallerlei.de` document root and
must not overwrite `discgolf.tallerlei.de`.
