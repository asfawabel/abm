# AI Coding Agent Guidelines for ABM-Site

Welcome to the ABM-Site codebase! This document provides essential guidelines for AI coding agents to be productive and aligned with the project's structure and conventions.

## Project Overview

ABM-Site is a React-based web application bootstrapped with [Create React App](https://github.com/facebook/create-react-app). The project follows a component-based architecture, with reusable components organized under `src/components` and page-specific styles and logic under `src/pages`.

### Key Directories
- **`src/components`**: Contains reusable UI components such as `Navbar`, `Footer`, and `Hero`.
- **`src/pages`**: Contains page-specific components and styles, e.g., `Home.js`, `Contact.js`.
- **`src/styles`**: Contains global styles, including `App.css`.
- **`public`**: Static assets like `index.html` and `manifest.json`.

## Developer Workflows

### Running the Application
- Use `npm start` to run the app in development mode. The app will be available at [http://localhost:3000](http://localhost:3000).

### Testing
- Run `npm test` to launch the test runner in interactive watch mode.
- Tests are located alongside components, e.g., `App.test.js`.

### Building for Production
- Use `npm run build` to create an optimized production build in the `build` folder.

## Project-Specific Conventions

### Component Structure
- Each component has its own CSS file for scoped styles, e.g., `Navbar.js` and `Navbar.css`.
- Components are functional and use React hooks for state management.

### Naming Conventions
- Files and directories use PascalCase for components (e.g., `Navbar.js`) and camelCase for utility functions.
- CSS classes follow the BEM (Block Element Modifier) methodology.

### External Dependencies
- The project relies on React and Create React App's default setup. Avoid introducing new dependencies without prior approval.

## Integration Points

### Data Flow
- The app uses React's Context API for global state management (if applicable).
- Props are the primary method for passing data between components.

### API Integration
- API calls (if any) should be abstracted into separate utility functions or services.

## Examples

### Adding a New Component
1. Create a new file in `src/components`, e.g., `ExampleComponent.js`.
2. Add a corresponding CSS file, e.g., `ExampleComponent.css`.
3. Export the component and import it where needed.

```jsx
// ExampleComponent.js
import React from 'react';
import './ExampleComponent.css';

const ExampleComponent = () => {
  return <div className="example">Hello, World!</div>;
};

export default ExampleComponent;
```

### Writing Tests
- Place test files alongside the component, e.g., `ExampleComponent.test.js`.
- Use Jest and React Testing Library for writing tests.

```jsx
// ExampleComponent.test.js
import { render, screen } from '@testing-library/react';
import ExampleComponent from './ExampleComponent';

test('renders the component', () => {
  render(<ExampleComponent />);
  const element = screen.getByText(/Hello, World!/i);
  expect(element).toBeInTheDocument();
});
```

## Notes
- Follow the existing patterns and conventions to maintain consistency.
- Refer to the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started) for advanced configuration and troubleshooting.

---

If you have any questions or need clarification, feel free to ask!