# Matrix portfolio — GitHub Pages

## Replace the site

1. Back up any custom changes in your GitHub repository first.
2. Extract the ZIP. Upload the **contents**, not the ZIP or its parent folder, into the same published directory as the existing `index.html` (normally the root of `main`). Replace `index.html`, `styles.css`, `script.js`, `content.js`, and `favicon.svg`. Keep your existing public assets if needed. Keep `.nojekyll` if it already exists.
3. Commit the changes. In Settings → Pages, verify that the selected branch and folder match the files you changed. Once the deployment succeeds, refresh with Ctrl+Shift+R. The HTML uses versioned script/style URLs to help invalidate old cached files.

## Edit only content.js for routine updates

- `name`: name displayed on the landing page.
- `introduction`: replace the neutral welcome line with your own text. Use backticks for multiple paragraphs.
- `sections`: each object becomes a clickable, expandable section under Projects.
- `links`: edit email, LinkedIn, GitHub and optional CV.

Add a new section inside the `sections` array (separate objects with commas):

```js
{
  title: 'Personal writing',
  description: 'Articles and notes',
  icon: 'document', // document, code, or folder
  projects: [
    { topic: 'Science', title: 'My article', pdf: './assets/article.pdf', link: '' },
    { topic: 'Software', title: 'Another project', pdf: '', link: 'https://example.com/' }
  ]
}
```

## PDFs and apps

Upload PDFs into the `assets/` folder on GitHub and set each project's `pdf` to `./assets/filename.pdf`. The link appears automatically. Only publish PDFs you have permission to share and that do not reveal private information.

The UV–Vis Analysis App is intentionally marked Coming soon. Change its `link` to the published app URL (or GitHub repository URL). GitHub Pages serves static HTML/CSS/JS: a Python/Streamlit app needs a separate running host, or you can link to its source repository. This website does not include the UV–Vis app itself.

Email opens the visitor's configured mail client. LinkedIn uses the profile URL previously supplied; check the destination before publishing. Public sites and their repository files are viewable by others; remove any contact links or files you prefer not to make public.

## Preview locally

Double-click `index.html` after extraction. No build tools, accounts or dependencies are required for a local preview. Motion can be paused from the header; reduced-motion preferences are respected.
