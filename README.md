# Ticket Management Web App

A robust React-based ticket management system with authentication, dashboard, and full CRUD operations.

## Features

- **Authentication System**: Login/Signup with form validation and session management
- **Protected Routes**: Dashboard and Ticket Management require authentication
- **Dashboard**: Overview with ticket statistics and quick navigation
- **Ticket Management**: Full CRUD operations with status tracking
- **Responsive Design**: Mobile-first approach with modern UI
- **Toast Notifications**: Centralized feedback system
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties
- **localStorage** - Data persistence

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**: Navigate to `http://localhost:5173`

## Test Credentials

For testing authentication:
- **Username**: `testuser`
- **Password**: `password123`

## UI Components

### Design System
- **Max Width**: 1440px container
- **Colors**: CSS custom properties for consistency
- **Cards**: Elevated surfaces with subtle shadows
- **Buttons**: Primary, secondary, and danger variants
- **Forms**: Inline validation with error states

### Layout Elements
- **Wavy Hero**: SVG-based decorative background
- **Decorative Circles**: Animated background elements
- **Responsive Navigation**: Mobile hamburger menu
- **Status Tags**: Color-coded ticket status indicators

## State Management

### Authentication
- Session token stored in `localStorage` as `ticketapp_session`
- User data persisted across browser sessions
- Automatic logout on session expiration

### Ticket Data
- Stored in `localStorage` as `ticketapp_tickets`
- Real-time CRUD operations
- Automatic ID generation and timestamps

### Toast Notifications
- Context-based state management
- Auto-dismiss after 4 seconds
- Success, error, and info variants

## Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader support for interactive elements
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Form Validation**: Clear error messages and instructions

## Error Handling

- **Form Validation**: Real-time inline error messages
- **Network Errors**: Graceful fallbacks with user feedback
- **Session Management**: Automatic redirect on authentication failure
- **Data Persistence**: Error recovery for localStorage operations

## Status Color Mapping

- **Open**: Blue (#007bff) - New tickets awaiting attention
- **In Progress**: Orange (#fd7e14) - Tickets being worked on
- **Closed**: Green (#28a745) - Completed tickets

## File Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx      # Site footer
│   └── ProtectedRoute.jsx # Route protection
├── context/            # React context providers
│   └── ToastContext.jsx # Toast notification system
├── pages/              # Route components
│   ├── Landing.jsx     # Home page
│   ├── Login.jsx       # Authentication
│   ├── Signup.jsx      # User registration
│   ├── Dashboard.jsx   # Stats overview
│   └── Tickets.jsx     # CRUD interface
├── utils/              # Helper functions
│   ├── auth.js         # Authentication utilities
│   └── storage.js      # Data persistence
├── styles.css          # Global styles and design system
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## Development

- **Hot Reload**: Vite provides instant feedback during development
- **ESLint**: Code quality and consistency
- **Modern JavaScript**: ES6+ features and React hooks
- **Component Architecture**: Modular and reusable components

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- **Code Splitting**: Route-based lazy loading ready
- **Optimized Assets**: Vite's built-in optimizations
- **Minimal Bundle**: Only necessary dependencies included
- **Fast Refresh**: Instant updates during development
