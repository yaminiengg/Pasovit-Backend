# Clothing E-commerce Backend

## Setup
1. Copy files into `backend/` folder.
2. Run `npm install`.
3. Create `.env` file based on `.env.example`.
4. Start MongoDB (Atlas or local).
5. Seed products (optional):
   - `npm run seed` (this uses MONGO_URI from .env)
6. Start server:
   - Dev: `npm run dev`
   - Prod: `npm start`

## API endpoints (summary)
- POST `/api/auth/register` {name, email, password}
- POST `/api/auth/login` {email, password}
- POST `/api/auth/logout` - clears cookie

- GET `/api/products` - query params: page, limit, search, category, size, minPrice, maxPrice
- GET `/api/products/:id`

- GET `/api/cart` - auth
- POST `/api/cart/add` - { productId, size, qty } - auth
- PUT `/api/cart/update` - { itemId, qty } - auth
- DELETE `/api/cart/remove/:itemId` - auth

- POST `/api/orders` - auth (uses logged-in user's cart if items not provided in body)
- GET `/api/orders` - list user's orders - auth
- GET `/api/orders/:id` - order detail - auth

## Notes
- Cart persistence for guests: Frontend should store cart in `localStorage`. After login, frontend should call a cart-merge endpoint or add items one-by-one to `/api/cart/add` to sync guest cart to server.
- Nodemailer: use Gmail with App Password or use Mailtrap in development.
