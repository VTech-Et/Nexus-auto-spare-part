# Migration Guide: PHP to React

This guide explains how to complete the migration from PHP to React.

## Setup Instructions

### 1. Install Dependencies

```bash
cd react-frontend
npm install
```

### 2. Copy Assets

Copy the following from the root directory to the React app:

```bash
# Copy CSS files
cp -r ../css react-frontend/src/

# Copy images
cp -r ../images react-frontend/public/

# Copy fonts
cp -r ../fonts react-frontend/public/
```

### 3. PHP Backend Modifications Needed

The PHP backend needs to be updated to return JSON responses instead of redirecting. Here's what needs to change:

#### account.php
- Return JSON with user data and status instead of `header('Location: ...')`
- Example response: `{"success": true, "user": {...}, "id": 123}`

#### Create products.php API endpoint
- Should return JSON array of products
- Endpoint: `/PHP/products.php`

#### Create sellerParts.php API endpoint  
- Should return JSON array of parts for a seller
- Endpoint: `/PHP/sellerParts.php?sellerId=123`

#### Update addPart.php
- Return JSON success/error response instead of redirecting

#### Create a DELETE endpoint for parts
- Endpoint: `/PHP/parts.php?id=123` (DELETE method)

## Running the Application

### Development Mode

```bash
npm run dev
```

The app will run on `http://localhost:3000` and proxy API requests to your PHP server.

### Production Build

```bash
npm run build
```

The built files will be in the `dist` directory, ready to be served with any static file server.

## Key Differences from PHP Version

1. **Client-Side Routing**: Uses React Router instead of server-side page navigation
2. **State Management**: Uses React Context API instead of PHP sessions (stored in localStorage)
3. **API Calls**: Uses Axios for HTTP requests instead of form submissions
4. **Component-Based**: UI is split into reusable React components
5. **Real-Time Updates**: UI updates without page reloads



