# Book Library

A small Angular application for managing a personal book library, built as part of an individual COOP training assignment. It demonstrates core Angular concepts including standalone components, Signals-based state management, routing, custom pipes, and a custom directive.

## Features

- Browse a list of books with cover images, genre, author, and availability status
- View full details of a single book on its own page
- Add new books through a validated form
- Delete books or mark them as favorites
- Live search by title
- Responsive card-based layout

## Angular Concepts Demonstrated

- **Components**: AppComponent, HeaderComponent, BookListComponent, BookItemComponent, AddBookComponent, BookDetailComponent (parent/child structure)
- **Signals**: book state is stored and updated in `BooksService`
- **Routing**: home route (`/`), detail route (`/item/:id`), wildcard "not found" route
- **Property, Event, Attribute, Class, and Two-Way Binding**: used throughout the components
- **Custom Pipe**: `ItemFilterPipe` filters books by title
- **Built-in parameterized Pipe**: `slice` (description preview) and `uppercase` (genre)
- **Custom Directive**: `HighlightActiveDirective` highlights favorited books
- **Dependency Injection**: `BooksService` injected via `inject()`
- **Template reference variable** and **`ngOnInit`**: used in the add-book form and book list

## Tech Stack

- Angular (standalone components, Signals, modern control flow syntax)
- TypeScript
- Open Library Covers API (real book cover images)

## Prerequisites

- Node.js installed on your machine

## Getting Started

```bash
npm install
ng serve
```

Then open `http://localhost:4200/` in your browser.

## Build

```bash
ng build
```

Compiled output is written to the `dist/` folder.

## Project Structure

```
src/app/
├── add-book/       # Form to add a new book
├── book-detail/    # Single book detail page
├── book-item/      # Individual book card
├── book-list/      # Home page listing all books
├── directives/     # Custom highlight directive
├── header/         # App header
├── not-found/      # 404 page
├── pipes/          # Custom search filter pipe
├── services/       # BooksService (state management)
└── book.model.ts   # Book TypeScript interface
```