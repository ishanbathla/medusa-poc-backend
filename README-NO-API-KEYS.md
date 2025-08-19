# Medusa Store Without API Keys

This setup allows you to use Medusa frontend and backend without requiring API keys for development.

## Features

- ✅ No API key required for store API calls
- ✅ Custom client that automatically adds dummy API keys
- ✅ Simple React components for displaying products
- ✅ Development-friendly configuration

## Setup

### 1. Environment Variables

The following environment variables are configured in `.env`:

```bash
MEDUSA_BACKEND_URL=http://localhost:9000
MEDUSA_DISABLE_API_KEY=true
```

### 2. Custom Client

A custom Medusa client is located at `src/lib/medusa-client.ts` that:
- Automatically adds dummy API keys to requests
- Provides simple methods for common operations
- Works without requiring the official medusa-js package

### 3. API Routes

Custom API routes are available at:
- `/api/store/products-no-key` - Products without API key requirement
- `/api/store/custom` - Custom middleware for bypassing API keys

## Usage

### Frontend Components

Use the `ProductList` component to display products:

```tsx
import ProductList from '../components/ProductList'

export default function MyPage() {
  return <ProductList />
}
```

### Direct API Calls

Use the custom client for direct API calls:

```tsx
import { products, cart, regions } from '../lib/medusa-client'

// Get all products
const productsList = await products.list()

// Get a specific product
const product = await products.retrieve('product-id')

// Create a cart
const newCart = await cart.create()
```

### Available Methods

- `products.list()` - Get all products
- `products.retrieve(id)` - Get a specific product
- `regions.list()` - Get all regions
- `cart.create()` - Create a new cart
- `cart.retrieve(id)` - Get a specific cart
- `cart.update(id, data)` - Update a cart
- `collections.list()` - Get all collections
- `categories.list()` - Get all categories

## Running the Application

1. Start the backend:
```bash
npm run dev
```

2. The frontend will be available at `http://localhost:3000`

3. The backend API will be available at `http://localhost:9000`

## Seed Data

To populate the database with sample data:

```bash
npx medusa exec ./src/scripts/seed.ts
```

This will create:
- Sample products (T-shirts, sweatshirts, etc.)
- Regions and currencies
- Shipping options
- API keys (though not required for this setup)

## Development Notes

- This setup is for development only
- API keys are automatically added as dummy values
- The custom client handles all authentication automatically
- No need to manage API keys manually

## Production

For production, you should:
1. Remove the custom client
2. Use proper API key authentication
3. Configure proper CORS settings
4. Use the official medusa-js package

## Troubleshooting

If you encounter issues:

1. Make sure the backend is running on port 9000
2. Check that the database is properly seeded
3. Verify the environment variables are set correctly
4. Check the browser console for any errors 