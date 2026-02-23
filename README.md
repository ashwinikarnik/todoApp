# ASU Todo App

A modern, feature-rich todo application built with Vue 3, featuring Arizona State University branding, drag-and-drop prioritization, and comprehensive state management.

## Features

### Core Functionality
- ✅ Add, edit, and delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Drag-and-drop task prioritization
- ✅ Real-time task management with Pinia state store
- ✅ Responsive design for mobile and desktop

### ASU Branding
- 🎨 Official ASU global header with logo and navigation
- 🎨 ASU global footer with links and social media
- 🎨 ASU brand colors (Maroon #8C1D40, Gold #FFC627)
- 🎨 Professional styling with CSS variables

### Technical Features
- ⚡ Vue 3 Composition API
- 🗄️ Pinia state management
- 🧪 Comprehensive test coverage (52 tests)
- 📱 Mobile-responsive design
- ♿ Accessibility-compliant markup
- 🎯 Professional code organization

## Tech Stack

- **Framework:** Vue 3.2.13
- **State Management:** Pinia 3.0.4
- **Build Tool:** Vue CLI 5.0
- **Testing:** Jest 30.2.0 + Vue Test Utils 2.4.6
- **Linting:** ESLint 7.32.0
- **Package Manager:** Yarn 1.22.22

## Project Structure

```
todo-app/
├── src/
│   ├── assets/
│   │   └── styles/           # Global styles
│   │       ├── main.css      # Main stylesheet
│   │       ├── variables.css # CSS variables
│   │       ├── base.css      # Base styles
│   │       └── utilities.css # Utility classes
│   ├── components/
│   │   ├── AsuHeader.vue     # ASU global header
│   │   ├── AsuFooter.vue     # ASU global footer
│   │   └── TodoDashboard.vue # Main todo component
│   ├── composables/
│   │   ├── useTodos.js       # Todo logic composable
│   │   └── useDragDrop.js    # Drag-drop composable
│   ├── stores/
│   │   └── todoStore.js      # Pinia store
│   ├── utils/
│   │   ├── helpers.js        # Helper functions
│   │   └── validators.js     # Validation functions
│   ├── App.vue               # Root component
│   └── main.js               # App entry point
├── tests/
│   └── unit/                 # Unit tests
│       ├── App.spec.js
│       ├── AsuHeader.spec.js
│       ├── AsuFooter.spec.js
│       └── TodoDashboard.spec.js
├── public/                   # Static assets
├── dist/                     # Build output
└── package.json              # Dependencies
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Yarn package manager

### Installation

1. Clone the repository:
```bash
git clone git@github.com:ashwinikarnik/todoApp.git
cd todoApp
```

2. Install dependencies:
```bash
yarn install
```

3. Start development server:
```bash
yarn serve
```

The app will be available at `http://localhost:8080`

## Available Scripts

### Development
```bash
yarn serve
```
Compiles and hot-reloads for development

### Production Build
```bash
yarn build
```
Compiles and minifies for production. Output goes to `dist/` directory.

### Testing
```bash
yarn test:unit
```
Runs all unit tests with Jest

### Linting
```bash
yarn lint
```
Lints and fixes files using ESLint

## Component Documentation

### TodoDashboard
Main component for task management.

**Features:**
- Add new tasks
- Edit existing tasks inline
- Delete tasks
- Mark tasks as complete
- Drag-and-drop reordering

**State Management:**
Uses Pinia store (`useTodoStore`) for centralized state.

### AsuHeader
Global header component with ASU branding.

**Features:**
- ASU logo linking to asu.edu
- Navigation links (Academics, Admissions, Research, Athletics)
- "My ASU" button
- Sticky positioning
- Responsive mobile layout

### AsuFooter
Global footer component with links and information.

**Features:**
- Four main sections (About ASU, Colleges & Schools, Resources, Connect)
- Social media links
- Legal links (Accessibility, Privacy, Terms, etc.)
- Copyright notice with current year
- Responsive grid layout

## State Management

The app uses Pinia for state management with the following structure:

**State:**
- `tasks` - Array of todo items
- `editingId` - ID of task being edited
- `editText` - Text content during editing
- `draggedIndex` - Index of dragged task
- `dragOverIndex` - Index of drop target

**Getters:**
- `completedTasks` - Filtered completed tasks
- `activeTasks` - Filtered active tasks
- `taskCount` - Total number of tasks
- `completedCount` - Number of completed tasks

**Actions:**
- `addTask(text)` - Add new task
- `deleteTask(id)` - Remove task
- `toggleComplete(id)` - Toggle completion status
- `startEdit(task)` - Enter edit mode
- `saveEdit(id)` - Save edited task
- `cancelEdit()` - Cancel editing
- `reorderTasks(from, to)` - Reorder via drag-drop

## Styling

The app uses a CSS variable system for consistent theming:

**Colors:**
- Primary: `#42b983` (Vue green)
- ASU Maroon: `#8C1D40`
- ASU Gold: `#FFC627`
- Text: `#2c3e50`
- Background: `#f5f5f5`

**Spacing:**
- Uses consistent spacing scale (xs, sm, md, lg, xl, 2xl, 3xl, 4xl)
- Defined in `src/assets/styles/variables.css`

## Testing

The project has comprehensive test coverage:

- **52 total tests** across 4 test suites
- **100% pass rate**
- Tests cover components, state management, and user interactions

Run tests with:
```bash
yarn test:unit
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Build for Production
```bash
yarn build
```

### Deploy to Static Hosting
The `dist/` folder can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static file hosting

### Example: Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Run linting and tests
5. Create a pull request

## Git Workflow

The project uses feature branches:
- `main` - Production-ready code
- `feature/*` - New features
- `refactor/*` - Code refactoring

## License

This project is private and not licensed for public use.

## Contact

For questions or issues, contact the development team.

## Acknowledgments

- Built with Vue 3
- Styled with ASU brand guidelines
- Tested with Jest and Vue Test Utils
