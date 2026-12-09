# My Portfolio

A simple static portfolio website built with **plain HTML, CSS and vanilla JavaScript**.
There are no frameworks, no dependencies and no build step: the files in this folder are exactly what gets served.

## Structure

```
my-portfolio/
├── index.html      # Home: name, short intro, buttons to the other pages
├── about.html      # About me: story, experience timeline, skills
├── projects.html   # 3 sample project cards
├── contact.html    # Contact form (front-end validation only, no backend)
├── 404.html        # Custom "page not found" page
├── css/
│   └── style.css   # One shared, responsive stylesheet (colors in :root variables)
├── js/
│   └── main.js     # Mobile menu toggle, footer year, contact form validation
├── images/
│   ├── avatar.svg      # Placeholder avatar (also used as the favicon)
│   └── project-1..3.svg # Placeholder project thumbnails
└── README.md
```

### Notes

- **Relative links everywhere** (`about.html`, `css/style.css`, `images/...`), so the site works
  from any folder an Nginx `root` points at, and also when opened straight from disk.
- **Shared layout:** every page repeats the same header and footer markup. The current page is
  marked with `aria-current="page"` in its nav link, which also styles it as active.
- **Theme:** change the colors, radius and fonts in the `:root` block at the top of `css/style.css`.
- **Mobile menu:** below 800px wide, the nav collapses behind a hamburger button handled by `js/main.js`
  (closes on Escape, on link click, or when the window gets wider).
- **Contact form:** `js/main.js` validates name, email and message and shows a success note.
  Nothing is sent anywhere. To make it real, point the form's `action` at a form service
  or your own backend and remove the `preventDefault()` call.
- **Images:** the SVGs are placeholders. Swap them for your own files (keep the names, or update the `src` attributes).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Serve with Nginx

Copy the folder to the server, e.g. `/var/www/my-portfolio`, then use a server block like:

```nginx
server {
    listen 80;
    server_name example.com;

    root /var/www/my-portfolio;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    error_page 404 /404.html;
    location = /404.html {
        internal;
    }
}
```

`try_files $uri $uri.html` also lets visitors use clean URLs like `/about`.

Test and reload:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

### A note on the 404 page and relative links

Nginx serves `404.html` at whatever URL was requested. For a missing top-level URL such as
`/nope` the relative links resolve correctly. For a missing nested URL such as `/a/b/nope`,
the browser resolves `css/style.css` as `/a/b/css/style.css`, so the 404 page would show unstyled.
If the site lives at the domain root, you can fix this by adding `<base href="/">` inside the
`<head>` of `404.html` only.
