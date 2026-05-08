# CineSearch - OMDB Movie Search Application

A full-featured React application that integrates with the OMDB API to allow users to search for movies, view detailed information, and manage a list of favorites.

## Features

- **Search**: Search for movies, series, or episodes by title.
- **Filter**: Filter search results by type (Movie, Series, Episode) using the OMDB API endpoints.
- **Pagination**: Browse through large sets of search results seamlessly.
- **Detailed View**: View comprehensive details about a selected movie including plot, cast, ratings, and a high-resolution poster.
- **Favorites**: Add movies to your favorites list. Favorites are persisted in the browser's local storage.
- **Responsive Design**: Fully responsive interface that looks great on mobile, tablet, and desktop devices.
- **Dark Mode Aesthetic**: A sleek, modern dark theme built with Tailwind CSS.

## Tech Stack

- **ReactJs** (v19)
- **React Router** (v7) for client-side routing
- **Tailwind CSS** (v4) for styling
- **Lucide React** for icons
- **Vite** as the build tool and development server

## Getting Started

### Prerequisites

You will need an OMDB API key to run this application. You can obtain a free key at [http://www.omdbapi.com/apikey.aspx](http://www.omdbapi.com/apikey.aspx).

### Installation

1. Clone the repository or download the source code.
2. Navigate into the project directory:
   ```bash
   cd movie_search_app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root of the project and add your API key:
   ```env
   VITE_OMDB_API_KEY=your_api_key_here
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Submission Instructions

To deploy this project to Netlify:

1. Push the code to a GitHub repository.
2. Log in to [Netlify](https://www.netlify.com/).
3. Click "Add new site" -> "Import an existing project".
4. Select GitHub and authorize Netlify.
5. Choose your repository.
6. The build settings should automatically be populated for a Vite project:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
7. Click "Deploy Site".
8. **Important**: Go to Site Settings > Environment Variables in Netlify and add your `VITE_OMDB_API_KEY`.

Once deployed, copy the Netlify URL and your GitHub repository URL and submit them to the portal.
