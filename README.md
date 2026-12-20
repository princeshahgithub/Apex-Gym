# Apex Gym

Shop and class-booking web app. React and Vite client, Node and Express server, MongoDB through Mongoose.

## Features

- Home, Shop, Classes, About Us and staff Admin pages
- Shop cart with Gym Pickup or Home Delivery checkout
- Class and studio reservations with booking-token cancellation
- Star reviews linked to an order when an order id is supplied
- Admin shop-item management, order list and review list

The original dark UI is preserved: background #0f1218, cards #1c2028, borders #2a3140, accent #c8ff4d and alert #ff4d4d.

## Live demo

Static demo with sample data: https://princeshahgithub.github.io/Apex-Gym/

The demo in `docs/` preserves the original dark UI and pages (Home, Shop, Classes, About Us, Admin, cart, checkout, reservations and reviews) with the sample shop catalogue. Express, MongoDB and payment processing do not run on GitHub Pages, so demo orders, bookings and reviews stay in the browser session only. There is no default admin password and no UPI ID in the demo; UPI is shown as not configured and Card or Cash at the desk remains available, with payment status `Unverified`.

Validate the demo:

```sh
node tools/validate-demo.mjs
```

## Run locally

Set a strong admin password first. Admin access stays disabled until `ADMIN_PASSWORD` is at least 12 characters. There is no default password.

```sh
cd server
npm install
ADMIN_PASSWORD='replace-with-a-long-secret' MONGO_URI='mongodb://localhost:27017/apexgym' npm start
```

In another terminal:

```sh
cd client
npm install
npm run dev
```

Open the Vite URL, usually http://localhost:5173. Staff admin is at `/#admin`.

If MongoDB is unavailable, the server uses an in-memory store and data resets when the process stops. Use MongoDB for persistent orders, bookings and reviews.

## Configuration

Server variables are listed in `server/.env.example`. The client reads `VITE_GYM_UPI_ID` from `client/.env.example`; when it is empty, UPI checkout is shown as not configured and Card or Cash at the desk remains available.

UPI, Card and Cash selections record the chosen method only. Orders are saved with payment status `Unverified`; staff must verify payment before fulfilment. This project does not process card payments and never collects card numbers.

## Tests

Offline validation tests:

```sh
cd server
npm test
```

API integration test against a running server:

```sh
cd server
ADMIN_PASSWORD='replace-with-a-long-secret' npm run test:api
```

Client production build:

```sh
cd client
npm run build
```

## Data

MongoDB database `apexgym` collections: `menus`, `orders`, `reservations` and `reviews`. Cart and customer details stay in browser localStorage. Booking tokens stay in browser localStorage and are required to cancel or delete a booking without admin access. Mobile-number booking lookup returns masked name and mobile fields.
