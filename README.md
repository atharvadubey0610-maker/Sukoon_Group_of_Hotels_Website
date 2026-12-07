 # Sukoon Group of Hotels — Official Showcase Website (Student Project)

A simple, clean, and mobile-friendly static website built as a Web Development Final Project for **Sukoon Group of Hotels** in **Jabalpur, Madhya Pradesh, India**.

## Business Introduction

**Sukoon Group of Hotels** is a Jabalpur-based hospitality group operating nature resorts and convenient city hotels for families, tourists, couples, and business travellers:

1. **Nisarg Resort, Barela** — *Village Sarora, Barela-Padwar Road, Jabalpur*
2. **Sukoon Resort, Tilwara** — *Near Tilwara Bridge, NH-7, Jabalpur*
3. **Sukoon City View, Agarwal Colony** — *675, Khermai Mandir Road, Jabalpur*
4. **Sukoon Pearl Inn, Yadav Colony** — *Garha Road, Opposite Telegraph Gate, Jabalpur*

> **Note:** Business owner permission and an owner interview have not yet been formally completed; the requirements documented in this project are proposed requirements based on verified public business information.

## Website Sections

- **Home:** Official business logo, resort hero image, welcome message, brief introduction, and an *Explore Properties* button.
- **About Us:** Business background and overview of hospitality services.
- **Our Properties:** Simple cards showing each of the four properties with its name, location, verified photograph, and short description.
- **Gallery:** A responsive grid of genuine hotel, resort, lawn, pool, dining, and room photographs.
- **Contact Us:** Verified Jabalpur office addresses, phone numbers, email (`sipljbp@gmail.com`), and a basic validated demonstration contact form (no backend server).

## Technologies Used

- **HTML5** — Semantic structure (`index.html`)
- **CSS3** — Responsive layout, hospitality colours (beige, white, green, light brown), and mobile media queries (`style.css`)
- **JavaScript** — Mobile menu toggle, active scroll link highlighting, and contact form validation (`script.js`)

## How to Run the Website Locally

1. Open the `Website/` folder.
2. Double-click `index.html` to open it in any web browser (Chrome, Edge, Firefox, Safari).
3. *(Optional)* To run using a local Python web server:
   ```bash
   cd Website
   python -m http.server 8000
   ```
   Then open `http://localhost:8000/` in your browser.

## How to Publish Using GitHub Pages (Free Hosting)

1. Sign in to your GitHub account at https://github.com and create a **new public repository** (for example, `sukoon-group-of-hotels`).
2. Upload **all contents inside the `Website/` folder** (`index.html`, `style.css`, `script.js`, and the `images/` folder) plus this `README.md` directly to the **root** of the `main` branch.
   - Make sure `index.html` is at the top level of your repository (not inside an extra `Website/` subfolder).
3. In your GitHub repository, open **Settings** -> **Pages**.
4. Under **Build and deployment / Source**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and refresh the **Settings -> Pages** page. GitHub will display your live public website URL in the format:
   `https://<your-github-username>.github.io/<repository-name>/`
7. Open that live URL in both desktop and mobile browsers to verify all images, links, and the contact form work properly.
8. Paste your actual **GitHub Repository URL** and **Live GitHub Pages URL** into `Documentation/RollNo_WD_FinalProject.pdf` (and rename the PDF using your real roll number) before submitting.
