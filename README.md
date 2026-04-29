# 🎬 TMDB Movie Search

A modern React application for searching and exploring movies using the TMDB API.
Built with a focus on clean architecture, performance, and user experience.

---

## 🚀 Features

### 🔍 Core Functionality

* Movie search with debounce
* Autocomplete suggestions while typing
* Movies grid with responsive layout
* Pagination with dynamic page range
* Movie details modal (with full information)
* Popular movies fallback on initial load

---

### 🎛 Advanced Filters

* Language selection (dynamic from TMDB configuration)
* Region filter (ISO countries)
* Release year / Primary release year
* Adult content toggle
* Filters applied instantly with API sync

---

### ⚡ UX & Performance

* Debounced search input
* Smart API fetching with caching
* Loading states:

  * top progress loader
  * skeletons
  * spinners
* Smooth modal animations
* Scroll lock handling for modal
* Empty state with visual feedback

---

### 🧠 Additional Features

* Genre mapping from TMDB API
* Fully typed API layer (TypeScript)
* Reusable utility functions
* Clean separation of concerns
* Ready for scaling

---

## 🛠 Tech Stack

* **React** (with hooks)
* **TypeScript**
* **Vite**
* **Tailwind CSS**
* **Headless UI**
* **React Query (@tanstack/react-query)**
* **Axios**
* **Husky + ESLint**

---

## 📦 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/tmdb-movie-search.git
cd tmdb-movie-search
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Setup environment variables

Create a `.env` file:

```env
VITE_JWT=your_jwt_token
```

---

### 4. Run development server

```bash
npm run dev
```

---

### 5. Build project

```bash
npm run build
```

---

## 🧠 Architectural Decisions

### 1. React Query for Server State

Used for:

* API caching
* request deduplication
* background refetching

---

### 2. Feature-based Architecture

Each domain (search, movies, filters) is isolated:

* improves scalability
* easier maintenance
* better separation of logic

---

### 3. Custom Hooks

Encapsulate logic:

* `useDebounce`
* `useMovieDetails`
* config hooks

---

### 4. Controlled Components

All inputs (search, filters) are fully controlled:

* predictable behavior
* easier debugging

---

### 5. Utilities Layer

Reusable logic extracted:

* image URL builder
* date formatting
* data mapping

---

## 🔥 API Integration

The app uses TMDB API:

* `/search/movie`
* `/movie/{id}` (details)
* `/movie/popular`
* `/configuration/*` (languages, countries, genres)

Optimized with:

* query keys
* caching strategies
* minimal re-fetching

---

## 🎯 Additional Improvements

* Dynamic language mapping (primary_translations + languages + countries)
* Optimized pagination rendering
* Modal UX with scroll lock and animations
* Clean error handling patterns
* Environment-based configuration

---

## 📸 Live Demo

👉 https://tmdb-movie-search-nu.vercel.app/

---

## 📌 Notes

This project was built as a technical assignment with focus on:

* clean architecture
* performance
* production-ready patterns

---

## 👨‍💻 Author

Developed by **Oleh Charupa**
