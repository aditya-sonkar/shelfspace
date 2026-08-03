# ShelfSpace

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?style=flat-square&logo=mongodb)
![Mongoose](https://img.shields.io/badge/Mongoose-ORM-red?style=flat-square&logo=mongoose)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS_v4-38bdf8?style=flat-square&logo=tailwind-css)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-black?style=flat-square&logo=vercel)
![License MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

ShelfSpace is a minimalist, editorial-style personal book manager, library logger, and digital bookshelf curation tool. Designed for readers who appreciate intention and visual aesthetics, it offers a tranquil environment to log what you read, reflect on your pages, and design your digital bookshelves with editorial curation.

## Key Features

- **Intentional Library Logging:** Track your physical or digital library with custom ratings, notes, and details.
* **Bespoke Shelves & Collections:** Group your editions into styled, color-coded custom shelves to curate your reading taste.
* **Premium Editorial Interface:** Built with a curated warm-cream color palette (`#f5efea`), custom serif typography, and elegant, high-contrast layouts.
- **Micro-Animations & Transitions:**
  * Staggered right-to-left slide-in navigation entry on page load.
  * Scroll-triggered scale-down collage animations (`scale(1.3)` to `scale(1)`).
  * Smooth-scrolling anchor navigation for sections.
- **Robust Auth & API Layer:** Secure JWT-based session management, Next.js route protection middleware, and MongoDB/Mongoose data storage.

---

## Screenshots

| Public Landing Page | Book Collage |
| :---: | :---: |
| ![Landing Page](./public/screenshots/landing.png) | ![Book Collage](./public/screenshots/hero.png) |
| *Editorial landing page with staggered nav and transitions* | *Curated book cover collage with interactive fan animation* |

| Book Details & Reviews | Library Overview |
| :---: | :---: |
| ![Book Details](./public/screenshots/book-details.png) | ![Library Dashboard](./public/screenshots/library-dashboard.png) |
| *Log details, ratings, page counts, and private notes* | *View and filter your personal collection by status or shelf* |

---

## Tech Stack

**Frontend:**
- **Language:** TypeScript & JavaScript
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS (v4) & Vanilla CSS
- **Transitions:** CSS Keyframes & IntersectionObserver Transitions

**Backend & Database:**
- **Database:** MongoDB
- **ORM:** Mongoose
- **Authentication:** JWT (JSON Web Tokens) & bcryptjs (HttpOnly Cookies)
- **Validations:** Zod

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas instance or local MongoDB server running

### 1. Clone & Install
Install the project dependencies in the root directory:

```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the root folder based on `.env.example`:

```env
# MongoDB connection URI
MONGODB_URI="mongodb+srv://<username>:<password>@cluster.mongodb.net/shelfspace"

# JWT secret key (minimum 8 characters)
JWT_SECRET="super_secret_jwt_key_here"
```

### 3. Run the Development Server
Start the local Next.js development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to view the ShelfSpace app!

### 4. Build for Production
To build and optimize the application for production locally:

```bash
npm run build
```

---

## License
This project is licensed under the MIT License.
