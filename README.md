# Movie Browser

A modern React-based movie browsing application that allows users to discover, search, and manage their favorite movies using The Movie Database (TMDb) API.

## Features

- **Movie Discovery**: Browse popular movies fetched from TMDb API
- **Search Functionality**: Search for specific movies by title
- **Favorites Management**: Add/remove movies to/from favorites with persistent storage
- **Responsive Design**: Clean, modern UI with CSS styling
- **Navigation**: Easy navigation between Home and Favorites pages

## Tech Stack

- **Frontend**: React 19.1.1 with Vite
- **Routing**: React Router DOM 7.8.2
- **State Management**: React Context API for favorites management
- **Data Persistence**: Local Storage for favorites
- **API**: The Movie Database (TMDb) API
- **Styling**: Custom CSS modules

## Project Structure

```
movie_browser/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx      # Individual movie display component
│   │   └── NavBar.jsx         # Navigation component
│   ├── pages/
│   │   ├── Home.jsx           # Main page with search and popular movies
│   │   └── Favorites.jsx      # User's favorite movies page
│   ├── context/
│   │   └── MovieProvider.jsx  # Context for favorites state management
│   ├── services/
│   │   └── api.jsx            # TMDb API integration
│   ├── css/                   # Component-specific stylesheets
│   ├── App.jsx                # Main app component with routing
│   └── main.jsx               # App entry point
```

## Key Functionality

- **Home Page**: Displays popular movies on load and allows users to search for specific titles
- **Movie Cards**: Show movie poster, title, release year, and favorite toggle button
- **Favorites System**: Uses React Context and localStorage to persist user's favorite movies
- **Error Handling**: Graceful error handling for API failures
- **Loading States**: User feedback during data fetching

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`

The application uses TMDb API for movie data and requires an API key for full functionality.
