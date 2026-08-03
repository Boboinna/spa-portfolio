# Personal Projects Showcase App

A simple single-page React app for adding, searching, and viewing personal projects.

<img src="./src/assets/hero.png" alt="screenshot" width="738">

## Features
- Add a project with a title and description
- Search projects by title or description
- Keep the layout simple with a clean color palette

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Start the app
   ```bash
   npm run dev
   ```
3. Open the local Vite URL shown in the terminal

## Usage
1. Type a project title and description in the form.
2. Click `Add Project` to save it to the list.
3. Use the search box to filter projects by title or description.

## Testing
Run the test suite with:
```bash
npm test
```

## Known Limitations
- Projects are stored in memory only, so they reset on page refresh.
- There is no edit or delete action yet.
- The app does not persist data to a backend or local storage.

