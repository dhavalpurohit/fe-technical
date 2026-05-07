# Next.js Admin Panel

A modern, responsive administrative dashboard built with Next.js, Material-UI (MUI), and Zustand.

## Features
- **Authentication**: Secure login using NextAuth.js with DummyJSON API.
- **User Management**: List users with pagination and search functionality.
- **Product Catalog**: Browse products with category filtering, search, and detailed views.
- **State Management**: Global state handling and client-side caching using Zustand.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views using MUI.

## Tech Stack
- **Framework**: Next.js (App Router)
- **UI Components**: Material-UI (MUI)
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **API**: DummyJSON

## Why Zustand?
Zustand was chosen for this project for several reasons:
1. **Simplicity**: It has a minimal API and much less boilerplate than Redux.
2. **Small Footprint**: It is extremely lightweight, which helps keep the bundle size small.
3. **Async Actions**: It handles asynchronous API calls natively within the store without needing extra middleware like Thunk or Saga.
4. **Performance**: It uses a subscription-based model that ensures only the components using specific parts of the state re-render.
5. **Caching**: Its flexibility makes it easy to implement custom caching strategies for API responses.

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fe-technical
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set environment variables**
   Create a `.env.local` file in the root directory and add:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Caching Strategy
This application implements a client-side caching strategy using Zustand.
- **Why Caching?**: To reduce redundant API calls, improve performance, and provide a snappier user experience when navigating between list and detail pages.
- **Implementation**: API responses are stored in the Zustand store's `cache` object using composite keys (e.g., `users-limit-skip` or `product-detail-id`). Before making an API call, the store checks if the data already exists in the cache.

## Optimization
- **React.memo**: Used for list items (UserRow, ProductCard) to prevent unnecessary re-renders.
- **useCallback / useMemo**: Used throughout the application to stabilize function references and expensive calculations.
- **Pagination**: Implemented on the server-side via DummyJSON API to ensure only the necessary data is loaded.
