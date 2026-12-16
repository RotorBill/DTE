# P11 Rev. 0.2 static hosting test (GitHub Pages)

This package is designed for static web hosting. It does not require a build command or a backend. The supplied application uses relative paths and maintains fictional data in the browser.

## Before publishing

1. Review the package contents and ensure only the original fictional demonstration is present.
2. Review access and visibility before creating a personal repository. A free personal GitHub account generally requires a public repository for Pages. A Pages site can be public when its underlying repository is private. Treat every deployed file as public.
3. Do not include any live records, credentials, internal training material, or material you are not permitted to publish. Only this independent demo package should be used for this test.
4. Do not enter real information into the published demonstration.

## Create and publish a test site

1. Sign in to your personal GitHub account.
2. Create a new project repository, for example dte-p11-demo (choose the actual repository name).
3. Extract the P11 ZIP locally. Upload the **contents** of the extracted DTE-P11_Rev0.2 folder to the repository root. Do not upload the ZIP as the website. Verify the root contains index.html, core/, content/, styles/ and the empty .nojekyll file. If the web uploader does not show the dotfile, create it separately in GitHub.
4. Commit the files to the selected branch (normally main).
5. In the repository, select **Settings > Pages**.
6. Under **Build and deployment**, select **Deploy from a branch**. Select the branch containing the files and **/(root)**. Save.
7. Monitor the Pages deployment. When successful, use the site URL shown in Settings > Pages.
8. Use HTTPS. Verify the page loads and the browser shows no missing asset or script errors. Run the acceptance tests.

The usual project URL format is https://USERNAME.github.io/REPOSITORY/. Use the actual URL GitHub supplies.

## Test storage and scope

Complete a fictional request and training plan, reload the same URL and check persistence in the same browser. Open the site in a different browser or private profile: it should have independent seed data. These are deliberate P11 limitations, not shared training records.

The MyBrand revision preserves the P11 storage-key namespace at the same URL. A new project URL or extracted folder may have independent records. The status pill explicitly reports NO SYNC.

The repository is for software and fictional content; do not use it as a user-record database. A live DTE will require an authorized backend that performs identity verification, role and organization access checks, record storage and auditing.

## Official GitHub instructions

- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages

No repository or Pages site has been created or published as part of this package delivery. Actual hosted deployment and company-browser compatibility are pending user testing.
