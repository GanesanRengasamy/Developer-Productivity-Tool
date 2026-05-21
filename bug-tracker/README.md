# Bug Tracker

A simple and polished bug tracking web app built with React and Tailwind CSS.

## Features

- **Bug List View** - Display bugs with title, description, priority, and status
- **Add New Bugs** - Form to report new bugs with title, description, and priority
- **Status Management** - Track bugs with Open, In Progress, and Fixed statuses
- **Filter by Status** - Filter bugs to view specific status categories
- **Priority Indicators** - Visual indicators for Low, Medium, and High priority bugs
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- React 19
- Vite 6
- Tailwind CSS 4

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── BugCard.jsx    # Individual bug display card
│   └── BugForm.jsx    # Form to add new bugs
├── data/
│   └── sampleData.js  # Initial sample bug data
├── App.jsx            # Main application component
├── index.css          # Global styles (Tailwind imports)
└── main.jsx           # Application entry point
```

## Status Values

- **Open** - Bug has been reported and awaits attention
- **In Progress** - Bug is currently being worked on
- **Fixed** - Bug has been resolved

## Priority Levels

- **Low** - Minor issue, can be addressed later
- **Medium** - Moderate impact, should be fixed soon
- **High** - Critical issue, requires immediate attention
