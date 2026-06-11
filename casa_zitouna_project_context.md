# Casa Zitouna Website - Project Context

## Project Summary

Casa Zitouna is a static tourist website for a rural guesthouse near Chefchaouen, Morocco. The site presents the guesthouse as a peaceful base for discovering the Rif Mountains, Chefchaouen's blue medina, Akchour, Talassemtane National Park, local food, and nearby cultural experiences.

The current project is built with:

- `index.html` for page structure and content.
- `styles.css` for layout, colors, responsive grids, cards, forms, and imagery.
- `index.js` for planned responsive navigation behavior.
- `images/` for the hero image, activity images, brand image, and guest avatars.

This is currently a front-end only static site. There is no build tool, package manager, backend, or real contact-form submission yet.

## Current File Structure

```txt
first/
|-- index.html
|-- index.js
|-- styles.css
|-- casa_zitouna_project_context.md
`-- images/
    |-- 482262687_122110718108780709_4407325033993948687_n.jpg
    |-- akchour-waterfall-and-gods-bridge-1000x600-1.jpeg
    |-- casa.jpeg
    |-- colorful-vibrant-indian-landscape.jpg
    |-- dkbohv3bonsevyfhtthf.jpg
    |-- Faiçal.png
    |-- food.jpg
    |-- medina.jpg
    |-- Shirley.png
    |-- Spanish-Mosque_3.png
    |-- Talassemtane.jpeg
    |-- Vincent.jpg
    `-- Yolanda.jpg
```

## Implemented Page Sections

### Header and Navigation

The header is sticky at the top of the page. It contains:

- Brand logo image from `images/482262687_122110718108780709_4407325033993948687_n.jpg`.
- Brand name: `Casa Zitouna`.
- Subtitle: `Gite rural - Maison d'hotes`.
- Navigation links:
  - Activities
  - Reviews
  - Contact

Current issue:

- `index.html` uses a Boxicons menu icon with `id="menu-icon"`.
- `index.js` expects a button with class `.nav-toggle` and a menu with `id="site-menu"`.
- Because those selectors do not match, the JavaScript currently exits early and does not control the mobile menu.
- `index.html` also does not currently load `index.js`; it only has a small inline script for the footer year.

Recommended fix:

- Either update the HTML to use `.nav-toggle` and `id="site-menu"`, then load `index.js`, or rewrite `index.js` to target `#menu-icon` and the existing `nav`.
- Add mobile CSS that displays the menu icon and opens/closes the nav links on small screens.

### Hero Section

The hero section is implemented in `index.html` and styled in `styles.css`.

Current content:

- Background image: `images/colorful-vibrant-indian-landscape.jpg`.
- Badge: `Near Chefchaouen - Rif Mountains`.
- Main heading: `Explore Blue Alleys, Waterfalls & Mountain Trails`.
- Supporting text about the blue medina, Talassemtane National Park, Akchour waterfalls, and Casa Zitouna.
- CTA links:
  - `See Activities`
  - `Book Your Stay`

Design behavior:

- Full-width image section.
- Dark gradient overlay for readability.
- Text positioned bottom-left.

### Activities Section

The activities grid is implemented with six cards. On desktop it uses three columns, on tablet two columns, and on small screens one column.

Implemented activities:

- Akchour Waterfalls & God's Bridge
  - Image: `images/akchour-waterfall-and-gods-bridge-1000x600-1.jpeg`
  - Tags: Hiking, Swimming spots, Nature

- Talassemtane National Park
  - Image: `images/Talassemtane.jpeg`
  - Tags: National Park, Cedars & firs, Wild vistas

- Spanish Mosque & Ras El-Maa
  - Image: `images/Spanish-Mosque_3.png`
  - Tags: Sunset, Short hike, City view

- Kasbah Museum & Blue Medina
  - Image: `images/medina.jpg`
  - Tags: Culture, Architecture, Photography

- Hike Jebel El-Kelaa
  - Image: `images/dkbohv3bonsevyfhtthf.jpg`
  - Tags: Full-day hike, Panoramic views, Adventure

- Local Tastes & Workshops
  - Image: `images/food.jpg`
  - Tags: Food tour, Goat cheese, Cooking

### Practical Info Band

The activities section includes an information band below the cards.

It currently explains:

- Start hikes early in summer.
- Bring water and sun protection.
- Some trails include streams, so wet-friendly trekking shoes or sandals can help.
- Casa Zitouna can help arrange guides, taxis, group tours, and tailored itineraries.

### Reviews Section

The reviews section is implemented with three guest review cards.

Current reviews:

- Shirley
  - Avatar: `images/Shirley.png`
  - Location: Ellesmere Port, United Kingdom
  - Rating: 5 stars

- Vincent
  - Avatar: `images/Vincent.jpg`
  - Location: Argenton-sur-Creuse, France
  - Rating: 5 stars

- Faiçal
  - Avatar: `images/Faiçal.png`
  - Location: Miami, Florida
  - Rating: 5 stars

Current issue:

- The ID `Faiçal` uses a special character.
- It works only if the HTML and CSS encoding is handled correctly.
- For simpler CSS and fewer encoding problems, use `id="Faical"` and rename the image to `Faical.png`, or keep the filename but use a safer class such as `class="avatar avatar-faical"`.

### Contact and Booking Section

The contact section is implemented with a two-column layout on desktop and a stacked layout on smaller screens.

Current content:

- Casa Zitouna name and location.
- Business type: rural guesthouse / gite rural / maison d'hotes.
- Contact form fields:
  - Name
  - Email
  - Message
  - Send request

Current behavior:

- The form does not submit to a backend.
- It prevents the default submit action and shows a browser alert saying the team will respond shortly.

Future options:

- Add a WhatsApp booking button.
- Add phone number or email.
- Add Google Maps link.
- Connect the form to a backend, Formspree, Netlify Forms, or another form service.

### Footer

The footer displays:

```txt
© [current year] Casa Zitouna. All rights reserved.
```

The year is set by an inline script in `index.html`.

## Styling Notes

The visual direction is dark, calm, and nature-focused, using navy backgrounds with turquoise/mint accents.

Important CSS variables:

```css
:root {
  --bg: #0b132b;
  --panel: #1c2541;
  --accent: #5bc0be;
  --accent-2: #6fffe9;
  --text: #e6edf3;
  --muted: #9fb3c8;
  --chip: #243b55;
  --shadow: 0 10px 25px rgba(0, 0, 0, .25);
  --radius: 18px;
  --radius-sm: 12px;
}
```

Responsive grids already exist for:

- `.grid`
- `.reviews`
- `.footgrid`

## Current Technical Notes

### Encoding

Several characters in the HTML and older Markdown appear as mojibake, for example `â€¢`, `GÃ®te`, and `FranÃ§ais`. This usually means the file was saved or read with the wrong encoding at some point.

Recommended approach:

- Save all source files as UTF-8.
- Replace broken text in `index.html` with correct characters or ASCII-safe text.
- Keep IDs, filenames, and CSS selectors simple when possible.

### JavaScript

`index.js` currently contains useful menu behavior:

- Toggle menu state on click.
- Close the menu after clicking a link.
- Close the menu on Escape.

But the script is not wired to the current HTML.

To make it active, the HTML and JS selectors need to match and `index.js` needs to be included:

```html
<script src="index.js"></script>
```

Place that script before `</body>`, after the existing footer-year script or combined with it.

### Boxicons

`index.html` loads Boxicons from:

```html
https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css
```

That means the menu icon depends on internet access. If the site should work fully offline, replace the icon with a local button made from spans or a local SVG/icon.

## Recommended Next Steps

1. Fix the mojibake text in `index.html`.
2. Connect the responsive navigation:
   - Add matching menu selectors.
   - Load `index.js`.
   - Add mobile open/closed styles.
3. Rename or simplify the `Faiçal` avatar ID to avoid selector and encoding trouble.
4. Decide whether the hero image should be Chefchaouen/Casa Zitouna-specific instead of the current large landscape image.
5. Optimize the large hero image `colorful-vibrant-indian-landscape.jpg`, which is about 15 MB.
6. Add real booking contact details such as WhatsApp, phone, email, or map link.
7. Add a `README.md` if this project will be published on GitHub.

## GitHub Pages Deployment Notes

This project can be deployed directly with GitHub Pages because it is a static site.

Basic workflow:

1. Create a GitHub repository.
2. Upload or push `index.html`, `styles.css`, `index.js`, `images/`, and this Markdown file.
3. Go to repository Settings.
4. Open Pages.
5. Select deploy from branch.
6. Choose the `main` branch and `/root` folder.
7. Save.

The final URL will look like:

```txt
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

## Beginner-Friendly Debugging Reminders

- If a CSS selector does not work, check whether it matches the exact HTML element.
- `#id` targets one element with that ID.
- `.class` targets any element with that class.
- `.avatar#Faical` means one element that has both class `avatar` and ID `Faical`.
- `.avatar #Faical` means an element with ID `Faical` inside another element with class `avatar`.
- If JavaScript seems inactive, check that the script file is loaded and that `querySelector` or `getElementById` matches the HTML.
- If images do not appear, check spelling, capitalization, file extension, and folder path.
