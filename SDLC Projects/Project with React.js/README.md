# ALIHASSAN - Crypto Revolution Platform

This is a React.js conversion of the original HTML/CSS project. It maintains the same structure and visual output while leveraging React's component-based architecture.

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          - Navigation bar with ALIHASSAN brand
│   ├── MainPage.js        - Hero section "Embrace the Crypto Revolution"
│   ├── Lottery.js         - Lottery/NFT cards section
│   ├── Stacking.js        - Stacking section
│   ├── Company.js         - Brand slider section
│   ├── Dao.js             - DAO section
│   ├── Launchpad.js       - Launchpad section
│   ├── Learn.js           - Learn to Earn section
│   ├── Seed.js            - Seed Funding section
│   ├── ThreeCards.js      - Info cards section
│   ├── Banner.js          - Banner section with floating icons
│   └── Footer.js          - Footer section
├── App.js                 - Main app component
├── index.js               - React entry point
└── style.css              - All styling (same as original)

public/
└── index.html             - HTML template for React

package.json              - Dependencies and scripts
```

## Features

- **Responsive Design**: Mobile-first responsive layout with media queries
- **Component-Based**: Modular React components for better maintainability
- **Bootstrap Integration**: Uses Bootstrap 5.3.8 for UI components
- **Font Awesome Icons**: Icon library integration
- **Animated Elements**: Infinitely scrolling brand slider
- **Same Output**: Identical visual output to the original HTML/CSS version

## Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm build`
Builds the app for production to the `build` folder.

## Installation

1. Navigate to the project directory
2. Run `npm install` to install dependencies
3. Run `npm start` to start the development server

## Notes

- All image paths reference the `/Images/` folder
- Bootstrap and Font Awesome are loaded from CDN in the public index.html
- The CSS file remains unchanged from the original project
- All responsive breakpoints are preserved (786px and 480px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
