# Pokédex

A Pokédex web application built with React and TypeScript, using the [PokéAPI](https://pokeapi.co/) as its data source.

This project is a hands-on exercise to practice modern frontend development, improve React and TypeScript skills, and apply software engineering best practices.

## Tech Stack

- **React** — UI development
- **TypeScript** — Static typing
- **Vite** — Development environment and build tool
- **CSS** — Styling
- **PokéAPI** — Pokémon data source

## Planned Features

The initial version (MVP) aims to include:

- Browse a list of Pokémon.
- Display Pokémon images, names, and Pokédex numbers.
- Search Pokémon by name or number.
- View detailed Pokémon information, including types and stats.
- Handle loading, error, and empty states.
- Responsive layout for different screen sizes.

## Project Structure

```text
src/
├── assets/
├── components/
├── features/
│   └── pokemon/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── types/
├── styles/
├── App.tsx
└── main.tsx
```

The project follows a feature-oriented structure to keep domain-specific logic and components organized while allowing shared UI components to be reused across the application.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd pokemon-pokedex
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

## Project Status

**In Development**

This project is currently in its initial setup phase. Features will be implemented incrementally as part of the learning and development process.

## Data Source

Pokémon data is provided by [PokéAPI](https://pokeapi.co/).

## License

This project is intended for educational and portfolio purposes.
