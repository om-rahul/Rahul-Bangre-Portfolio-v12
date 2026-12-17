# Rahul S. Bangre | Cloud & DevOps Engineering Portfolio

I design cloud infrastructure and automate deployments across Azure, AWS and Google Cloud. This portfolio brings together my experience, technical skills, certifications, project plans and interactive architecture diagrams.

Explore the featured Azure landing zone, the AKS delivery pipeline and the Kubernetes troubleshooting guide. The project cards show the status of each project. Visitors can download my résumé or contact me through email or [LinkedIn](https://www.linkedin.com/in/rahul-s-bangre).

## What's in this export

| File | Purpose |
| --- | --- |
| `index.html` | Complete static website with embedded styles, JavaScript, logos, diagrams and résumé PDF |
| `README.md` | Repository overview and deployment instructions |

The website uses Cambria where installed and Caladea as a fallback. It includes light and dark themes. No package installation, API key, database or build command is needed. This export excludes private study guides, administrative tools and server-side forms.

## 1. Preview before publishing

1. Extract the ZIP. Open `index.html` in a browser with JavaScript enabled.
2. Check the contact links and select **Download resume**. Review the PDF and confirm that all its details can be shared publicly. Anyone can download the embedded PDF from a public repository.
3. Review project statuses and certification details. If changes are needed, edit the original portfolio and generate a fresh static export before publishing.
4. Upload only the two files listed above. Keep any full application backups, credentials and private documents outside the public repository.

## 2. Choose the public address

Replace `username` with your actual GitHub username in lowercase. Choose one row.

| Site type | Repository name | Public address after deployment |
| --- | --- | --- |
| Personal homepage | `username.github.io` | `https://username.github.io/` |
| Separate portfolio | `rahul-portfolio` | `https://username.github.io/rahul-portfolio/` |

If your personal homepage already exists, use the separate portfolio option to keep it intact. Both addresses work with this export. Links such as `#/projects` open sections within the same file.

## 3. Create a repository

1. Sign in to [GitHub](https://github.com/) and open [New repository](https://github.com/new).
2. Select your personal account as the owner. Enter your chosen repository name.
3. Choose **Public**. Leave **Add README** off because this package already includes one. Skip the license and .gitignore options unless you need them.
4. Select **Create repository**.

On a phone, use GitHub in a browser. If controls are hidden, enable **Desktop site** in the browser menu.

## 4. Upload the extracted files

1. On the empty repository page, select **uploading an existing file**. In an initialized repository, use **Add file → Upload files**.
2. Choose both `index.html` and `README.md` from the extracted folder. Upload the files directly, without the enclosing folder or ZIP.
3. Enter `Publish engineering portfolio` as the commit message. Select **Commit changes**.
4. Open **Code**. Confirm that both files appear at the top level. Check the branch name in the dropdown. The instructions below assume `main`. If yours differs, select that branch instead.

## 5. Enable GitHub Pages

1. Open the repository's **Settings** tab. On a narrow screen, check the overflow menu.
2. Under **Code and automation**, select **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select **main** and **/(root)**, then click **Save**.
5. Open **Actions** to follow the Pages deployment. Allow up to 10 minutes for the site to appear.
6. Return to **Settings → Pages** and select **Visit site**. Copy this address for your résumé and LinkedIn profile. The github.com repository address opens the code and README.

## 6. Test public access

Open the published address in a private browser window while signed out of GitHub.

- Check the homepage, navigation and color theme on desktop and mobile.
- Open **Projects** and select a project. Refresh the page to test its direct link.
- Open **Architecture**, choose the AKS pipeline and select **Render Mermaid**.
- Download the résumé and check the email and LinkedIn links.

## Updates and recovery

This is a static snapshot. Changes to the original portfolio do not sync automatically. Generate a new public export, upload the replacement `index.html` to the same branch and folder, and commit. GitHub Pages republishes from that branch. Update this README only when the instructions or overview change.

To restore an earlier version, open the file's **History**, find a known working version, download its raw file and upload it again as `index.html`. Check the deployment in **Actions**.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| 404 after deployment | Use the address shown in **Settings → Pages**. Include the repository path for a project site. Confirm the selected branch and folder. |
| README appears instead of the website | Check that you opened the Pages URL. Confirm that lowercase `index.html` sits beside `README.md` and has no extra .txt extension. |
| Branch dropdown is empty | Commit the two files first, then reopen Pages settings. |
| Page is blank | Enable JavaScript and open the actual site in a browser. Check that the complete HTML file was uploaded. |
| Old content still appears | Check the latest deployment under **Actions**, then reload in a private window. |
| Deployment fails | Open the failed run under **Actions** and read the first failed step. Confirm that Pages is enabled for the repository. |

## Official GitHub documentation

- [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)
- [Upload files to a repository](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [Choose a GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Troubleshoot a GitHub Pages 404 error](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)
