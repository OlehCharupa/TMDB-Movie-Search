# 🎬 TMDB Movie Search

A modern React application for searching and exploring movies using the TMDB API.
Focused on clean architecture, performance, and production-ready UX.

---

## 🚀 Features

### 🔍 Core Functionality

* Movie search with debounce
* Autocomplete suggestions
* Movies grid with responsive layout
* Pagination with dynamic page range
* Movie details modal
* Popular movies on initial load

---

### 🎛 Advanced Filters

* Language (dynamic from TMDB configuration)
* Region (ISO countries)
* Release year & primary release year
* Adult content toggle
* Filters trigger API requests automatically

---

### ⚡ UX & Performance

* Debounced search input
* Conditional rendering (history vs autocomplete)
* Smart API caching via React Query
* Loading states:

  * top progress bar
  * spinner
* Smooth modal animations
* Scroll lock for modal (no background scroll)
* Empty state UI

---

### 🧠 Additional Features

* Search history (localStorage, deduplicated, limited)
* Genre mapping from TMDB API
* Fully typed API layer (TypeScript)
* Reusable utilities
* Error handling (API + UI)

---

## 🧪 Testing

Basic unit tests implemented using:

* useDebounce hook
* utility functions
* UI components (SearchHistory)

Run tests:

```bash
npm run test
```

---

## 💥 Error Handling

* API errors handled via React Query (`isError`, retry button)
* Global React Error Boundary for runtime errors

---

## 🛠 Tech Stack

* React + TypeScript
* Vite
* Tailwind CSS
* Headless UI
* @tanstack/react-query
* Axios
* Vitest + React Testing Library
* Husky + ESLint

---

## 📦 Installation & Setup

```bash
git clone https://github.com/YOUR_USERNAME/tmdb-movie-search.git
cd tmdb-movie-search
npm install
```

---

### Environment variables

```env
VITE_JWT=your_jwt_token
```

---

### Run project

```bash
npm run dev
```

---

### Build

```bash
npm run build
```

---

## 🧠 Architectural Decisions

* React Query for server state and caching
* Feature-based modular structure
* Custom hooks for reusable logic
* Controlled inputs for predictability
* Separation of UI and business logic

---

## 🔥 API Integration

Used endpoints:

* `/search/movie`
* `/movie/{id}`
* `/movie/popular`
* `/configuration/*`

Optimized via query keys and caching strategy.

---

## 📸 Live Demo

👉 https://tmdb-movie-search-nu.vercel.app/

---

## 👨‍💻 Author

Oleg Charupa
