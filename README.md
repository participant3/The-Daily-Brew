# The Daily Brew

A simple, responsive coffee shop website built using Vue 3, TypeScript, Vite and SCSS.

The project focuses on front-end development, reusable components, API integration, state management and responsive web design.

## Tech Stack

- **Vue 3** — Front-end framework using the Composition API.
- **TypeScript** — Static typing and improved code maintainability.
- **Vite** — Development server and build tool.
- **SCSS** — Reusable and maintainable styling.
- **Vue Router** — Navigation between pages.
- **Reqres** — API integration for product data.
- **DummyJSON** — Authentication API.
- **i18next** — Internationalisation and language translation.

## Features

- Coffee shop landing page.
- Dynamic menu with products fetched from an API.
- Product search and category filtering.
- Product details modal.
- Customer review carousel.
- Customer feedback form.
- Responsive navigation and hamburger menu.
- Multilingual support.
- User authentication.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd coffee-shop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

The application uses Reqres to fetch product data.

Create a `.env` file in the root directory by copying the provided `.env.example` file:

```bash
cp .env.example .env
```

Open the `.env` file and provide the required API URL and API key:

```env
VITE_REQRES_API_URL=your_api_url
VITE_REQRES_API_KEY=your_api_key
```

The API URL and API key can be obtained from the [Reqres dashboard](https://reqres.in/).

Ensure that your credentials provide access to the required product collection.

**Note:**

- The Menu page will not load products without valid API configuration.
- Do not commit the `.env` file to the repository.
- Only use API keys that are safe for frontend usage.
- Restart the development server after modifying environment variables.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the website.

### 5. Build the project

To create a production build:

```bash
npm run build
```

## Project Architecture

The project follows the Atomic Design methodology to organise components into reusable and maintainable structures.

```text
coffee-shop/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── atoms/
│   │   │   └── explore-button.vue
│   │   ├── molecules/
│   │   │   └── product-card.vue
│   │   └── organisms/
│   │       ├── intro-section.vue
│   │       ├── nav-bar.vue
│   │       └── product-grid.vue
│   ├── pages/
│   │   ├── home-page.vue
│   │   └── menu-page.vue
│   ├── router/
│   │   └── index.ts
│   ├── services/
│   │   └── product-service.ts
│   ├── styles/
│   │   ├── _mixins.scss
│   │   ├── _variables.scss
│   │   └── main.scss
│   ├── App.vue
│   └── main.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

### Component Structure

- **Atoms** — Small, reusable UI elements such as buttons.
- **Molecules** — Components that combine smaller UI elements, such as product cards.
- **Organisms** — Larger UI sections, such as the navigation bar and product grid.
- **Pages** — Complete views displayed through Vue Router.
- **Services** — Functions responsible for communicating with external APIs.

## SCSS Styling

SCSS is used to maintain consistent and reusable styling throughout the application.

| File              | Purpose                                               |
| ----------------- | ----------------------------------------------------- |
| `_variables.scss` | Shared colours, typography, spacing and border radii. |
| `_mixins.scss`    | Reusable Flexbox layouts and styling patterns.        |
| `main.scss`       | Global application styling.                           |

Component-specific styles are maintained using scoped SCSS.

## API Integration

The application uses external APIs for product data and authentication.

- [Reqres](https://reqres.in/) — Product data retrieval.
- [DummyJSON](https://dummyjson.com/) — User authentication.

## Troubleshooting

### Menu page displays "Unable to load products"

Ensure that:

- The `.env` file exists in the root directory.
- The API URL and API key are correctly configured.
- The API credentials have access to the product collection.
- The development server has been restarted after updating the `.env` file.

## Learning Objectives

This project was developed to practise:

- Vue 3 Composition API.
- TypeScript.
- Atomic Design methodology.
- Component communication and reusability.
- Reactive state management.
- API integration and asynchronous operations.
- Vue lifecycle hooks.
- Responsive web design.
- Internationalisation.
- User authentication.
- Environment variable configuration.
