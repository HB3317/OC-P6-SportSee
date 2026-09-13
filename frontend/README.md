# SportSee - Frontend
## Technologies

- React
- React Router
- Vite
- Recharts
- CSS
- Fetch API

## Installation

From the `frontend` directory, install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application is available at:

```text
http://localhost:5173
```

## Data source

The application can use either mock data or API data.

The data source is configured in:

```text
app/config.js
```

To use mock data:

```js
export const CHOSEN_DATA = MOCK;
```

To use API data:

```js
export const CHOSEN_DATA = SERVER;
```

Switching the data source does not require any changes to the application components.

## Project structure

```text
app/
├── components/   # Reusable React components
├── context/      # Authentication context
├── hooks/        # Custom React hooks
├── layouts/      # Application layouts
├── mock/         # Mock data
├── pages/        # Application pages
├── services/     # Data requests and browser storage
├── styles/       # CSS files
├── utils/        # Utility functions
├── config.js     # Data source configuration
├── root.jsx      # Application root
└── routes.js     # Route configuration
```

## Features

- User authentication
- Protected routes
- User profile page
- Sports activity dashboard
- Activity statistics
- Period navigation
- Data visualization with Recharts
- Loading and error state management
- Mock and API data support

## Build

Create a production build with:

```bash
npm run build
```