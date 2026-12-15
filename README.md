# The Daily Brew

A simple, responsive coffee shop website built using Vue 3, TypeScript, Vite and SCSS.

The project focuses on front-end development, reusable components, API integration, state management and responsive web design.

## Tech Stack

- **Vue 3** — Front-end framework using the Composition API.
- **TypeScript** — Static typing and improved code maintainability.
- **Vite** — Development server and build tool.
- **SCSS** — Reusable and maintainable styling.
- **Vue Router** — Navigation between pages.
- **Vuex** — One store with namespaced modules for authentication, cart, orders and feedback.
- **Reqres** — API integration for product data.
- **DummyJSON** — Authentication API.
- **i18next** — Internationalisation and language translation.

## Features

- Coffee shop landing page, customer review carousel and store information page.
- Menu with products fetched from Reqres, text search and category filters.
- Cart with quantity selection, item removal, a running total and order confirmation. Orders update the available quantities in the current menu session.
- Customer feedback form with a confirmation message.
- Responsive navigation and hamburger menu.
- English and Spanish translations.
- Demo sign-in and sign-up flows via DummyJSON.

## Getting Started

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+.

### 1. Clone the repository

```bash
git clone https://github.com/participant3/The-Daily-Brew.git
cd The-Daily-Brew
```

### 2. Install dependencies

npm install

### 3. Configure environment variables

The application uses Reqres to fetch product data.
Copy `.env.example` to `.env.local` in the repository root.

Set the collection records URL and API key in `.env.local`.

```env
VITE_REQRES_API_URL=your_api_url
VITE_REQRES_API_KEY=your_api_key
```

Use a key with read access to the product collection in the `prod` environment. Vite exposes `VITE_` variables in the browser bundle, so use a key intended for browser use. Restart the dev server after editing the file. [Reqres dashboard](https://reqres.in/)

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

The build runs a TypeScript check and writes the production files to `dist/`. Run `npm run preview` to preview that build locally.

## Project Architecture

The project follows the Atomic Design methodology to organise components into reusable and maintainable structures.

```text
The-Daily-Brew/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── atoms/
│   │   │   └── explore-button.vue
│   │   ├── molecules/
│   │   │   ├── modal-dialog.vue
│   │   │   └── product-card.vue
│   │   └── organisms/
│   │       ├── intro-section.vue
│   │       ├── nav-bar.vue
│   │       └── product-grid.vue
│   ├── pages/
│   │   ├── home-page.vue
│   │   ├── menu-page.vue
│   │   └── our-store.vue
│   ├── composables/
│   │   └── use-auth-submit.ts
│   ├── router/
│   │   └── index.ts
│   ├── services/
│   │   ├── auth-service.ts
│   │   └── product-service.ts
│   ├── styles/
│   │   ├── _mixins.scss
│   │   ├── _variables.scss
│   │   └── main.scss
│   ├── App.vue
│   └── main.ts
├── stores/
│   ├── index.ts
│   └── modules/
│       ├── auth.ts
│       ├── cart.ts
│       ├── feedback.ts
│       └── orders.ts
├── utils/
│   ├── i18n.ts
│   └── locales/languages/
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

`ModalDialog` provides the shared slide-in panel for authentication, feedback and the cart. Each parent controls whether it is open and provides the content through a slot.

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
