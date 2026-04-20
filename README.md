# Orchid Galleria Storefront

A small React + Vite storefront demo that renders mall inventory cards from local JSON data. Each product variant has its own countdown timer, and expired variants become unavailable in the UI.

## Features

- Product grid generated from `src/data.json`
- Variant-level countdown timers
- Search by product name, brand, store, tag, or keyword
- Category filter with live inventory counts
- Responsive card layout built with Tailwind CSS

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- ESLint 9

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local Vite URL shown in the terminal.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Project Structure

```text
src/
  App.jsx         App shell and filtering logic
  Navbar.jsx      Search and category controls
  Card.jsx        Product card UI
  Variants.jsx    Variant pricing and countdown state
  data.json       Mock inventory dataset
  index.css       Global styling
```

## Notes

- Timers start on client render and reset on refresh.
- Product data is currently mocked from a local JSON file.
- Images are loaded from `picsum.photos` placeholders.

## GitHub Setup

After creating a repository on GitHub, you can connect and push this project with:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
