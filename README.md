# Library Web - Frontend Application

A modern library management system web application built with React, TypeScript, and Vite.

## 🚀 Features

- **User Authentication** - Register, login, and profile management
- **Book Browsing** - Search, filter, and explore books by category/author
- **Book Borrowing** - Cart system and loan management
- **Reviews & Ratings** - Read and write book reviews
- **Admin Dashboard** - Manage books, users, and loans
- **Responsive Design** - Works seamlessly on desktop and mobile

## 🛠 Tech Stack

- **Frontend Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **State Management:** Redux Toolkit
- **Data Fetching:** TanStack Query (React Query)
- **Styling:** Tailwind CSS + shadcn/ui components
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Form Validation:** Custom validation
- **Date Handling:** Day.js
- **Notifications:** Sonner (toast notifications)

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔌 API Integration

The application is fully integrated with the backend API at:
```
https://be-library-api-xh3x6c5iiq-et.a.run.app
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)
- `GET /api/me` - Get user profile with statistics
- `PATCH /api/me` - Update user profile

#### Books
- `GET /api/books` - List books (supports filters: q, category, sortBy, sortOrder)
- `GET /api/books/:id` - Get book details
- `GET /api/books/recommend` - Get recommended books
- `POST /api/books` - Create book (admin only)
- `PUT /api/books/:id` - Update book (admin only)
- `DELETE /api/books/:id` - Delete book (admin only)

#### Authors
- `GET /api/authors` - List all authors
- `GET /api/authors/:id/books` - Get author with their books

#### Categories
- `GET /api/categories` - List all categories

#### Loans
- `POST /api/loans` - Borrow a book
- `GET /api/me/loans` - Get user's loans (supports status filter: BORROWED, RETURNED, LATE)
- `GET /api/loans` - Get all loans (admin only)
- `POST /api/loans/:id/return` - Return a book

#### Reviews
- `GET /api/reviews/book/:id` - Get book reviews
- `POST /api/reviews` - Create a review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `GET /api/me/reviews` - Get user's reviews

### Response Format

All API responses follow this structure:

```typescript
{
  success: boolean;
  message: string;
  data: T; // Response data
}
```

Paginated responses use:

```typescript
{
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

## 🏗 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── admin/         # Admin-specific components
│   ├── book/          # Book-related components
│   ├── cart/          # Shopping cart components
│   ├── checkout/      # Checkout flow components
│   ├── layout/        # Layout components (Header, Footer, etc.)
│   ├── loans/         # Loan management components
│   ├── profile/       # User profile components
│   ├── reviews/       # Review components
│   └── ui/            # Base UI components (shadcn/ui)
├── lib/
│   ├── api/           # API service modules
│   │   ├── auth.ts
│   │   ├── books.ts
│   │   ├── authors.ts
│   │   ├── categories.ts
│   │   ├── loans.ts
│   │   ├── reviews.ts
│   │   └── users.ts
│   ├── api-client.ts  # Axios instance with interceptors
│   └── utils.ts       # Utility functions
├── pages/             # Page components
│   ├── admin/         # Admin pages
│   └── ...            # User-facing pages
├── store/             # Redux store
│   └── slices/        # Redux slices (auth, cart, ui)
├── types/
│   └── api.ts         # TypeScript type definitions
├── App.tsx            # Main app component
└── main.tsx           # Entry point
```

## 🔐 Authentication

The application uses JWT-based authentication:

1. User registers/logs in
2. Backend returns JWT token
3. Token is stored in Redux state and localStorage
4. Axios interceptor automatically adds token to all requests:
   ```typescript
   Authorization: Bearer {token}
   ```

## 💾 State Management

### Redux Slices

**authSlice** - Authentication state
- User information
- JWT token
- Login status

**cartSlice** - Shopping cart (frontend-only)
- Cart items
- Selected books for borrowing

**uiSlice** - UI state
- Theme
- Loading states
- Modals

### React Query

Used for server state management:
- Automatic caching
- Background refetching
- Optimistic updates
- Query invalidation

## 🎨 Styling

The project uses Tailwind CSS with shadcn/ui components:

- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Pre-built accessible components
- **Custom theme** - Defined in `tailwind.config.js`

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://be-library-api-xh3x6c5iiq-et.a.run.app
```

## 🧪 Type Safety

The project uses TypeScript with strict type checking. All API types are defined in `src/types/api.ts` and match the backend API structure.

## 🚧 Development Notes

### API Client Configuration

The Axios client is configured with:
- Base URL from environment variables
- Request interceptor for authentication
- Response interceptor for error handling
- Automatic JSON parsing

### Cart Implementation

The cart is implemented entirely on the frontend using Redux:
- No backend cart API
- Persisted to localStorage
- Converted to loan requests on checkout

### Admin Features

Admin pages include:
- Book management (CRUD operations)
- User management
- Loan monitoring
- Borrowed books tracking

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔄 Data Flow

1. User interacts with UI
2. Component triggers action (mutation/query)
3. React Query/Redux handles the request
4. API client sends HTTP request
5. Backend processes and responds
6. Response updates local state
7. UI re-renders automatically

## 🐛 Known Issues

- None currently reported

## 📄 License

This project is part of the Library Management System MVP.

## 🤝 Contributing

For contributions and development guidelines, please contact the project maintainers.

---

Built with ❤️ using React + TypeScript + Vite
