# The PetHouse Mobile

**Student:** ZERGUINI Maylis
**Module:** WAMD, TD-TP 5, ENSTA Algiers

## Description

The PetHouse Mobile is the mobile version of The PetHouse online pet shop, built with React Native and Expo. Users can create an account, browse food and gear for their pets, manage a cart and place an order with payment on delivery.

It reuses the Node.js/Express backend and MongoDB database of the web application.

## Technologies used

- React Native and Expo
- React Navigation (native stack)
- Axios and Fetch API
- AsyncStorage (saves the user session)
- React Context (authentication and cart)
- react-native-svg, Google Fonts (Lilita One, Nunito)
- Node.js, Express, MongoDB (existing backend)
- Google Apps Script and Google Sheets (order storage)

## API used

The app calls the existing REST API on port `5000`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Product details |
| GET | `/images/...` | Product images and logo |

The JWT is stored on the device and sent in the `Authorization: Bearer` header of API requests.

Orders are sent separately to a Google Apps Script web app, which records them in Google Sheets (`src/api/orders.js`).

## Main features

- Landing screen
- Registration, login and logout, with the session kept after closing the app
- Product list with search, filters by animal and type, and pull to refresh
- Product details with stock status
- Cart: add, remove, change quantities, clear
- Checkout form with validation and payment on delivery
- Loading indicators, error messages and retry

## Project structure

```
src/
  api/          API client and requests
  components/   Reusable components
  constants/    Colors and formatting
  context/      Authentication and cart state
  navigation/   App navigator
  screens/      Application screens
```

## Running the application

### Requirements

- Node.js (LTS) and npm
- Expo Go on an Android phone, or an Android emulator
- The PetHouse backend running with its MongoDB database

### Steps

1. Start the backend on port `5000`.

2. Clone and install the app:
   ```bash
   git clone https://github.com/Maylis-Z/pethouse-mobile.git
   cd pethouse-mobile
   npm install
   ```

3. Set the backend address in `src/api/client.js`:
   ```js
   const PC_IP = 'YOUR_PC_IP';
   ```
   - Physical phone: use your computer's local IPv4 address (`ipconfig` on Windows). The phone and computer must be on the same Wi-Fi.
   - Android emulator: use `10.0.2.2`.

4. Start Expo:
   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go, or press `a` to open the Android emulator.

## Screenshots

| Landing | Register | Login |
|---|---|---|
| <img src="screenshots/landing.jpg" alt="Landing" width="220"> | <img src="screenshots/register.jpg" alt="Register" width="220"> | <img src="screenshots/login.jpg" alt="Login" width="220"> |

| Product list | Search and filters | Product details |
|---|---|---|
| <img src="screenshots/products.jpg" alt="Product list" width="220"> | <img src="screenshots/search.jpg" alt="Search and filters" width="220"> | <img src="screenshots/details.jpg" alt="Product details" width="220"> |

| Cart | Form validation | Order confirmation |
|---|---|---|
| <img src="screenshots/cart.jpg" alt="Cart" width="220"> | <img src="screenshots/validation.jpg" alt="Form validation" width="220"> | <img src="screenshots/confirmation.jpg" alt="Order confirmation" width="220"> |
