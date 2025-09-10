# Task Management Application

A modern React task management application built with TypeScript, Redux Toolkit, and Tailwind CSS.

## Tech Stack

### Core
- [React](https://reactjs.org/) - A JavaScript library for building user interfaces
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript at any scale
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Redux Toolkit](https://redux-toolkit.js.org/) - The official, opinionated toolkit for Redux

### Styling
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Lucide Icons](https://lucide.dev/) - Beautiful & consistent icons

### Testing
- [Jest](https://jestjs.io/) - JavaScript Testing Framework
- [React Testing Library](https://testing-library.com/react) - Testing utilities for React
- [MSW (Mock Service Worker)](https://mswjs.io/) - API mocking library

### Development Tools
- [ESLint](https://eslint.org/) - JavaScript linting utility
- [PostCSS](https://postcss.org/) - A tool for transforming CSS with JavaScript
- [Docker](https://www.docker.com/) - Container platform

## Project Structure

```
project/
├── src/
│   ├── features/           # Feature-based modules
│   │   ├── auth/          # Authentication feature
│   │   ├── tasks/         # Tasks feature
│   │   └── theme/         # Theme feature
│   ├── mocks/             # MSW API mocking
│   ├── App.tsx            # Main App component
│   ├── main.tsx          # Application entry point
│   └── store.ts          # Redux store configuration
├── public/               # Static assets
├── docker/              # Docker configuration
└── package.json        # Project dependencies
```

## Getting Started

### Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at http://localhost:5173

### Running with Docker

1. Build the Docker image:
   ```bash
   docker build -t react-app .
   ```

2. Run the container:
   ```bash
   docker run -d -p 8080:80 react-app
   ```
   The application will be available at http://localhost:8080

## API Mocking

This project uses Mock Service Worker (MSW) to mock API requests. This allows for:
- Development without a backend
- Consistent testing environment
- Offline development capability

### How Mocking Works

1. MSW intercepts HTTP requests at the network level
2. Requests are handled by mock handlers defined in `src/mocks/handlers.ts`
3. Mock data is stored in localStorage to persist between sessions

### Mock Endpoints

- POST /login - Authentication endpoint
  - Username: "user"
  - Password: "password"
- GET /tasks - Retrieve tasks
- POST /tasks - Create new task
- PUT /tasks/:id - Update task
- DELETE /tasks/:id - Delete task

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run tests
- `npm run lint` - Lint code
- `npm run preview` - Preview production build locally

## Dependencies

### Production Dependencies
```json
{
  "@reduxjs/toolkit": "^2.0.0",
  "lucide-react": "^0.294.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-redux": "^9.0.0"
}
```

### Development Dependencies
```json
{
  "@testing-library/jest-dom": "^6.1.4",
  "@testing-library/react": "^14.1.2",
  "@testing-library/user-event": "^14.5.1",
  "@types/react": "^18.2.37",
  "@types/react-dom": "^18.2.15",
  "@typescript-eslint/eslint-plugin": "^6.10.0",
  "@typescript-eslint/parser": "^6.10.0",
  "@vitejs/plugin-react": "^4.2.0",
  "autoprefixer": "^10.4.16",
  "eslint": "^8.53.0",
  "eslint-plugin-react-hooks": "^4.6.0",
  "eslint-plugin-react-refresh": "^0.4.4",
  "jest": "^29.7.0",
  "msw": "^2.0.9",
  "postcss": "^8.4.31",
  "tailwindcss": "^3.3.5",
  "typescript": "^5.2.2",
  "vite": "^5.0.0"
}
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001 # Your API URL (when not using MSW)
```

## Docker Configuration

The application is containerized using a multi-stage build process:

1. Build Stage:
   - Uses Node.js Alpine image
   - Installs dependencies
   - Builds the application

2. Production Stage:
   - Uses Nginx Alpine image
   - Serves the built static files
   - Handles routing for SPA
   - Configures CORS and caching

## Browser Support

The application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
