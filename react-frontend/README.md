# Nexus Auto Spare Parts - React Frontend

This is the React frontend application for Nexus Auto Spare Parts, converted from the original PHP application.

## Project Structure

```
react-frontend/
├── src/
│   ├── components/      # Reusable React components
│   ├── pages/           # Page components
│   ├── context/         # React Context API for state management
│   ├── services/        # API service layer
│   └── css/             # CSS styles (copied from original project)
├── public/              # Static assets
└── package.json         # Dependencies and scripts
```

## Getting Started

### Installation

1. Navigate to the react-frontend directory:
```bash
cd react-frontend
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Features

- **Customer Authentication**: Login and signup for customers
- **Seller Authentication**: Separate login/registration for sellers
- **Product Browsing**: View and search for auto parts
- **Shopping Cart**: Add products to cart (requires login)
- **Seller Dashboard**: 
  - Manage profile
  - Add new parts
  - View and delete listed parts

## Backend Integration

The React app communicates with the PHP backend via API endpoints. The Vite dev server is configured to proxy API requests to your PHP server.

Make sure your PHP backend is running and update the proxy configuration in `vite.config.js` if needed.

## Notes

- The CSS files need to be copied from the original `css/` directory to `react-frontend/src/css/`
- Image assets need to be copied to `react-frontend/public/images/`
- Font files need to be copied to `react-frontend/public/fonts/`
- The PHP backend endpoints may need to be adjusted to return JSON instead of redirecting



