# VH TOUR & TRAVEL

Welcome to **VH Tour & Travel**, a static website template for a travel agency. This project is designed to showcase destinations, travel packages, and services, allowing users to explore travel options and book their next vacation.

## Features
- **Responsive Design**: Built using HTML5, CSS3, and Bootstrap 5 to ensure a seamless experience on all devices (mobile, tablet, desktop).
- **Multiple Pages**: Includes Home, Destinations, Packages, Services, Gallery, About Us, Contact Us, and a Login/Signup portal.
- **Dynamic UI**: Uses JavaScript and Font Awesome icons to enhance user interaction.

## Folder Structure
The repository is structured to be easily deployed on static hosting platforms like Netlify. All deployable assets are securely contained inside the `html/` directory.

```
/
├── html/                      # The root publish directory for the web server
│   ├── index.html             # The main entry point (Home page)
│   ├── about.html             # About Us page
│   ├── destinations.html      # Popular destinations
│   ├── packages.html          # Travel packages
│   ├── service.html           # Services offered
│   ├── gallary.html           # Photo gallery
│   ├── contact.html           # Contact form page
│   ├── Login/                 # Contains Login and Signup pages
│   ├── CSS/                   # All stylesheets
│   ├── JAVASCRIPT/            # All JavaScript files
│   └── images/                # All static image assets
└── README.md
```

## How to Run Locally
Since this is a static website, you do not need any complex backend servers or build steps to run it. 

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Vinayak123V/VH-TOUR-TRAVEL.git
   ```
2. **Open the project**:
   Navigate to the `html/` folder and simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).
   Alternatively, you can use the **Live Server** extension in VS Code to run it with live reloading.

## Deployment on Netlify
This project is configured and fully optimized for **Netlify** deployment.

1. Create a new site on Netlify and link it to this GitHub repository.
2. Under **Build settings**, configure the following:
   - **Base directory**: Leave blank
   - **Build command**: Leave blank
   - **Publish directory**: `html`
3. Click **Deploy Site**. Netlify will automatically publish the contents of the `html` folder. Every time you push a new commit to the `main` branch, Netlify will automatically redeploy the site.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome

## License
This project is open-source and available under the MIT License.
