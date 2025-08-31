# Modern Portfolio Website

## Overview
This is a modern, responsive portfolio website designed to showcase your skills, experience, and projects to potential employers. The design is inspired by Brittany Chiang's portfolio, featuring a sleek dark theme with vibrant accent colors and smooth animations.

## Features
- Responsive design that works on all devices
- Modern and clean UI with a dark theme
- Smooth scrolling and animations
- Interactive project cards
- Custom cursor effects
- Mobile-friendly navigation
- Sections for About, Experience, Projects, and Contact

## File Structure
```
├── index.html          # Main HTML file
├── styles/
│   ├── main.css        # Base styles and variables
│   ├── sections.css    # Hero, About, and Experience section styles
│   └── projects.css    # Projects and Contact section styles
├── js/
│   └── main.js         # JavaScript for interactivity
└── assets/            # Images and other media
```

## Customization

### Personal Information
To customize this portfolio for your own use, you should update the following:

1. In `index.html`:
   - Replace "Your Name" with your actual name
   - Update the tagline and description in the hero section
   - Modify the About Me section with your personal story
   - Update the Experience section with your work history
   - Replace project descriptions with your own projects
   - Update the contact information and social links

2. In the `assets` folder:
   - Replace profile.jpg with your own photo
   - Add screenshots of your projects (project1.jpg, project2.jpg, etc.)

### Colors and Styling
The color scheme can be modified in the `main.css` file by changing the CSS variables in the `:root` selector.

## Running the Website
To preview the website locally, you can use any simple HTTP server. For example:

1. Using Python's built-in HTTP server:
   ```
   python -m http.server
   ```

2. Using Node.js and npx:
   ```
   npx serve
   ```

## Deployment
This website can be deployed to any static hosting service such as:
- GitHub Pages
- Netlify
- Vercel
- AWS S3

## License
Feel free to use this template for your personal portfolio.

---

*Designed with ❤️ - Inspired by Brittany Chiang's portfolio*
