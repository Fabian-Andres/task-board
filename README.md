# Task Management Dashboard

A comprehensive task management application built with React 19, React Router 7, TypeScript, and modern web technologies. This project demonstrates advanced React patterns, accessibility best practices, performance optimization techniques, and comprehensive testing strategies.

[Live demo](https://task-board-fjelgs891-fabianandres-projects.vercel.app/)

## 🚀 Features

- **Complete CRUD Operations**: Create, read, update, and delete tasks with full form validation
- **Advanced Filtering & Sorting**: Filter by status and priority, sort by due date, priority, or creation date
- **Responsive Design**: Mobile-first design that works seamlessly across all device sizes
- **Accessibility First**: Full keyboard navigation, screen reader support, and ARIA compliance
- **Performance Optimized**: Memoized components, optimized re-renders, and efficient state management
- **Type Safety**: Comprehensive TypeScript implementation with strict mode enabled
- **Modern Routing**: React Router 7 with file-based routing and dedicated task detail pages
- **Real-time Updates**: Instant filtering and sorting without page reloads
- **Local Storage**: Persistent task storage with automatic synchronization

## 🕹️ Tech Stack

- **Runtime**: Bun (fast JavaScript runtime and package manager)
- **Frontend**: React 19 with TypeScript
- **Routing**: React Router 7 with file-based routing
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **State Management**: Custom hooks with optimized React state
- **Testing**: Jest + React Testing Library + ts-jest
- **Icons**: Lucide React
- **Build Tool**: Vite 6 for fast development and building

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+ or Bun 1.0+
- Bun package manager (recommended) or npm

### Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/Fabian-Andres/task-board
   cd task-board
   ```

2. **Install dependencies**

   ```bash
   bun install
   # or
   npm install
   ```

3. **Start the development server**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application.

### Running Tests

```bash
# Run all tests
bun run test

# Run tests in watch mode
bun run test:watch

# Run tests with coverage
bun run test:coverage
```

## 🏗 Architecture & Design Decisions

### React Router 7 Implementation

**File-based Routing**: The application uses React Router 7 with a clean routing structure:

- **Root Route** (`/`): Redirects to main dashboard
- **Tasks Route** (`/tasks`): Main dashboard with task list, filters, and statistics
- **Dynamic Route** (`/tasks/:taskId`): Individual task detail pages with full CRUD operations
- **Layout System**: Shared navigation and styling through React Router layout routes

### State Management Strategy

**Custom Hook Pattern**: Instead of using external state management libraries, I implemented a custom `useTasks` hook that encapsulates all task-related logic. This approach provides:

- **Simplicity**: No external dependencies or complex setup
- **Performance**: Optimized with `useMemo` and `useCallback` for minimal re-renders
- **Type Safety**: Full TypeScript integration with strict typing
- **Testability**: Easy to unit test in isolation
- **Local Storage Integration**: Automatic persistence with localStorage fallback

### Testing Architecture

**Comprehensive Test Coverage**: The application includes a robust testing setup:

- **Minimal Dependencies**: Optimized test dependencies removing redundant packages
- **ESM Support**: Full ESM/TypeScript compatibility with ts-jest
- **React Testing Library**: Component testing focused on user behavior
- **Jest Configuration**: Custom jest.config.ts with proper module mapping
- **Mock Strategy**: Comprehensive mocking of APIs and localStorage

### Component Architecture

**Composition over Inheritance**: The application uses a component composition pattern with:

- **Memoized Components**: Critical components are wrapped with `React.memo` to prevent unnecessary re-renders
- **Callback Optimization**: All event handlers use `useCallback` for referential stability
- **Prop Drilling Avoidance**: State is managed at the appropriate level and passed down efficiently

### Performance Optimizations

1. **Memoization Strategy**:
   - `useMemo` for expensive computations (filtering, sorting, statistics)
   - `useCallback` for event handlers to maintain referential stability
   - `React.memo` for components that receive stable props

2. **Efficient Rendering**:
   - Pagination considerations for large datasets (100+ tasks)
   - Optimized list rendering with proper key props

3. **Vite Optimizations**:
   - Fast Hot Module Replacement (HMR)
   - Optimized asset loading and bundling
   - Tree-shaking friendly imports
   - TypeScript path mapping

### Accessibility Implementation

**WCAG 2.1 AA Compliance**:

- **Keyboard Navigation**: Full keyboard support with logical tab order
- **Screen Reader Support**: Comprehensive ARIA labels and semantic HTML
- **Focus Management**: Proper focus indicators and focus trapping in modals
- **Color Contrast**: All text meets WCAG contrast requirements
- **Date Picker Accessibility**: Enhanced date picker with keyboard navigation

## 🧪 Testing Strategy

### Unit Tests Coverage

- **Custom Hooks**: Comprehensive testing of `useTasks` hook functionality
- **Component Logic**: Critical user interactions and state changes
- **Edge Cases**: Error handling, empty states, and boundary conditions
- **API Mocking**: Complete mock implementation for localStorage and API calls

### Test Files

- `__tests__/hooks/use-tasks.test.ts`: Tests for task management logic including:
  - Initial state management
  - CRUD operations
  - Filtering and sorting
  - Pagination
  - Error handling
  - Local storage integration

### Testing Philosophy

- **Behavior-Driven**: Tests focus on user behavior rather than implementation details
- **Accessibility Testing**: Ensures components work with assistive technologies
- **Performance Testing**: Validates that optimizations work as expected
- **ESM Compatibility**: Full support for modern JavaScript modules

## 🎯 Key Features Deep Dive

### Task Management

Each task contains:

- **Title** (required): Brief description of the task
- **Description** (optional): Detailed information
- **Status**: "To Do", "In Progress", or "Done"
- **Priority**: "Low", "Medium", or "High"
- **Due Date** (optional): Target completion date with dayjs formatting
- **Timestamps**: Creation and last updated dates

### Filtering & Sorting

**Real-time Filtering**:

- Filter by task status (To Do, In Progress, Done)
- Filter by priority level (Low, Medium, High)
- Combine multiple filters simultaneously
- Clear all filters with one click

**Multi-field Sorting**:

- Sort by due date (with null values handled appropriately)
- Sort by priority (High → Medium → Low)
- Sort by creation date
- Toggle ascending/descending order

### Date Picker Integration

**Enhanced Date Handling**:

- Custom date picker component built with react-day-picker
- String-based date handling for form compatibility
- dayjs integration for consistent date formatting
- Accessibility-focused design with keyboard navigation

### Routing Structure

- `/`: Redirect to tasks dashboard
- `/tasks`: Main dashboard with task list, filters, and statistics
- `/tasks/:taskId`: Detailed task view with full CRUD operations
- Automatic navigation with React Router Link components

## 🔧 Configuration & Customization

### Environment Variables

No environment variables are required for basic functionality. The application runs entirely client-side with localStorage persistence.

### Styling Customization

The application uses Tailwind CSS 4 with a custom design system:

- **Colors**: Defined in component styles with CSS custom properties
- **Components**: shadcn/ui components with custom styling
- **Responsive Design**: Mobile-first approach with Tailwind utilities
- **Theme System**: Consistent color palette and typography

### Adding New Features

The modular architecture makes it easy to extend:

1. **New Task Fields**: Add to the `Task` interface in `app/src/types/tasks.ts`
2. **Additional Filters**: Extend the `TaskFilters` type and update the filtering logic
3. **Custom Sorting**: Add new sort fields to the `SortField` type
4. **New Routes**: Create new pages in the `app/routes/` directory following React Router conventions

---

Built with ❤️ using React Router.
