
# SCENTSTUDIO – Luxury Perfume E-Commerce Website

A modern and elegant perfume e-commerce website built using React.js and Vite. ScentStudio provides customers with a seamless shopping experience to explore fragrances, discover perfumes by mood, manage wishlists, and place orders.

## Project Overview

ScentStudio is a frontend-based e-commerce application designed for a luxury perfume store. It includes separate customer and administrator modules to manage shopping activities and store operations.

## Features

### Customer Module
- Customer Registration and Login
- Home Page with Featured Perfumes
- Browse Perfume Collections
- Shop by Mood
- Product Details
- Search and Filter Products
- Shopping Cart
- Wishlist Management
- Checkout
- My Orders
- Customer Profile

### Admin Module
- Admin Login
- Admin Dashboard
- Manage Products (Add, Edit, Delete)
- Manage Orders
- Update Order Status
- Manage Stock and Inventory
- Manage Registered Customers
- Manage Customer Reviews
- Low Stock and Out-of-Stock Alerts

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website Structure |
| CSS3 | Styling and Layout |
| JavaScript | Application Logic |
| React.js | Frontend Development |
| React Router DOM | Navigation |
| LocalStorage | Browser Data Storage |
| Lucide React | Icons |
| Vite | Development and Build Tool |

## Project Structure

```text
scentstudio/
├── public/
├── src/
│   ├── admin/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kavyasirugubattula/scentstudio.git
```

### 2. Navigate to the Project Folder

```bash
cd scentstudio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:5173/
```

## Application Storage

This project uses browser LocalStorage to maintain:
- Customer information
- Product information
- Shopping cart
- Wishlist
- Orders
- Stock details
- Customer reviews

## Limitations

- This is a frontend-only project.
- Data is stored in browser LocalStorage.
- Backend database integration is not implemented.
- Real online payment gateway integration is not implemented.
- Authentication is a frontend demonstration and is not suitable for production use.

## Future Enhancements

- Backend integration using Spring Boot or Node.js.
- Database integration using MySQL.
- Secure authentication and authorization.
- Online payment gateway integration.
- Real-time order tracking.
- Email notifications.

## Developed By

**Kavya Sirugubattula**

B.Tech – Computer Science and Engineering (AI & ML)

## License

This project is developed for academic and educational purposes.
