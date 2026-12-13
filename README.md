# maintenance-site-staging

Staging copy of the DBW Contracting site, served at https://dbw.aw-communications.co.uk for client review.
Not indexed (noindex meta tag + robots.txt). Approved changes are copied to ashwillis97/maintenance-site (live).

## Client editing (Pages CMS trial)

- Editable content lives in `_data/*.yml`; `index.html` reads it with Jekyll (built automatically by GitHub Pages).
- `.pages.yml` controls what can be edited at https://app.pagescms.org. Uploads go to `img/` (jpg/png/webp, max 3MB).
- Layout, styling and scripts stay in `index.html` and can't be changed from the CMS.
- To undo the trial, reset `main` to the `before-cms` branch.
