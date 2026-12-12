# The PetHouse Mobile

**Student:** Maylis (add your full name)
**Module:** WAMD, TD-TP 5, ENSTA Algiers

## Description
The mobile version of The PetHouse pet shop. It uses the same Node.js/Express backend and MongoDB database as the web app.

## Technologies
- React Native and Expo
- React Navigation
- Node.js, Express and MongoDB (existing backend)
- Google Apps Script and Google Sheets (order storage)

## API
Base URL: `ADD_YOUR_DEPLOYED_BACKEND_URL` (set in `src/api/client.js`)

- `GET /api/products`: product list
- `GET /api/products/:id`: product details
- Registration and login with JWT (see `src/api/auth.js`)

## Main features
- Register, login and logout
- Product list with search and filters
- Product details
- Cart with quantity changes
- Checkout with payment on delivery
- Loading and error states

## Run the app
```bash
git clone https://github.com/YOUR_USERNAME/pet-house-mobile.git
cd pet-house-mobile
npm install
npx expo start
```
Scan the QR code with Expo Go.

## Screenshots
See the `screenshots/` folder.
