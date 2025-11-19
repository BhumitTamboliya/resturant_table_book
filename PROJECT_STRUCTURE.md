# SmartDine - Project Structure Documentation

Detailed explanation of the project architecture and file organization.

## 📁 Directory Structure

```
SmartDine/
│
├── src/                                    # Source files
│   ├── app/                                # Application code
│   │   │
│   │   ├── components/                     # Reusable Components
│   │   │   ├── header/                     # Navigation header
│   │   │   │   ├── header.component.ts     # Component logic
│   │   │   │   ├── header.component.html   # Template
│   │   │   │   └── header.component.css    # Styles
│   │   │   │
│   │   │   ├── footer/                     # Footer component
│   │   │   │   ├── footer.component.ts
│   │   │   │   ├── footer.component.html
│   │   │   │   └── footer.component.css
│   │   │   │
│   │   │   └── dish-card/                  # Dish display card
│   │   │       ├── dish-card.component.ts
│   │   │       ├── dish-card.component.html
│   │   │       └── dish-card.component.css
│   │   │
│   │   ├── pages/                          # Page Components
│   │   │   ├── home/                       # Home page
│   │   │   │   ├── home.component.ts
│   │   │   │   ├── home.component.html
│   │   │   │   └── home.component.css
│   │   │   │
│   │   │   ├── menu/                       # Menu listing page
│   │   │   │   ├── menu.component.ts
│   │   │   │   ├── menu.component.html
│   │   │   │   └── menu.component.css
│   │   │   │
│   │   │   ├── about/                      # About page
│   │   │   │   ├── about.component.ts
│   │   │   │   ├── about.component.html
│   │   │   │   └── about.component.css
│   │   │   │
│   │   │   ├── feedback/                   # Feedback form page
│   │   │   │   ├── feedback.component.ts
│   │   │   │   ├── feedback.component.html
│   │   │   │   └── feedback.component.css
│   │   │   │
│   │   │   └── admin/                      # Admin section
│   │   │       ├── login/                  # Admin login
│   │   │       │   ├── login.component.ts
│   │   │       │   ├── login.component.html
│   │   │       │   └── login.component.css
│   │   │       │
│   │   │       └── dashboard/              # Admin dashboard
│   │   │           ├── dashboard.component.ts
│   │   │           ├── dashboard.component.html
│   │   │           └── dashboard.component.css
│   │   │
│   │   ├── services/                       # Angular Services
│   │   │   ├── auth.service.ts             # Authentication service
│   │   │   ├── menu.service.ts             # Menu CRUD operations
│   │   │   └── feedback.service.ts         # Feedback management
│   │   │
│   │   ├── guards/                         # Route Guards
│   │   │   └── auth.guard.ts               # Auth & Admin guards
│   │   │
│   │   ├── models/                         # TypeScript Interfaces
│   │   │   ├── dish.model.ts               # Dish interface
│   │   │   ├── user.model.ts               # User interface
│   │   │   └── feedback.model.ts           # Feedback interface
│   │   │
│   │   ├── app.component.ts                # Root component
│   │   ├── app.component.html              # Root template
│   │   ├── app.component.css               # Root styles
│   │   ├── app.routes.ts                   # Route configuration
│   │   └── app.config.ts                   # App configuration
│   │
│   ├── assets/                             # Static Assets
│   │   ├── data/
│   │   │   └── menu.json                   # Mock menu data
│   │   └── images/                         # Image files
│   │       └── placeholder.jpg
│   │
│   ├── styles.css                          # Global styles
│   ├── index.html                          # Main HTML file
│   ├── main.ts                             # Application entry point
│   └── favicon.ico                         # Favicon
│
├── angular.json                            # Angular CLI configuration
├── package.json                            # Dependencies & scripts
├── tsconfig.json                           # TypeScript configuration
├── tsconfig.app.json                       # App TypeScript config
├── tsconfig.spec.json                      # Test TypeScript config
├── .gitignore                              # Git ignore rules
├── .editorconfig                           # Editor configuration
├── firebase.json                           # Firebase hosting config
├── .firebaserc                             # Firebase project config
├── README.md                               # Main documentation
├── QUICKSTART.md                           # Quick start guide
├── DEPLOYMENT.md                           # Deployment guide
└── PROJECT_STRUCTURE.md                    # This file
```

## 🏗️ Architecture Overview

### MVC Pattern Implementation

**Models** (`src/app/models/`)
- Define data structures and interfaces
- TypeScript interfaces for type safety
- Enums for constants

**Views** (`*.component.html`)
- HTML templates for UI
- Data binding and directives
- User interaction handling

**Controllers** (`*.component.ts` + Services)
- Component logic and state management
- Business logic in services
- Data flow coordination

## 📦 Component Hierarchy

```
AppComponent (Root)
│
├── HeaderComponent (Navigation)
│   ├── RouterLink directives
│   └── Authentication state display
│
├── RouterOutlet (Dynamic content)
│   │
│   ├── HomeComponent
│   │   └── DishCardComponent (x3 featured)
│   │
│   ├── MenuComponent
│   │   └── DishCardComponent (multiple)
│   │
│   ├── AboutComponent
│   │
│   ├── FeedbackComponent
│   │
│   └── Admin Routes
│       ├── LoginComponent
│       └── DashboardComponent
│           └── DishCardComponent (with admin controls)
│
└── FooterComponent
```

## 🔄 Data Flow

```
User Action
    ↓
Component (*.component.ts)
    ↓
Service (*.service.ts)
    ↓
HTTP Request / Local Storage
    ↓
Observable Stream (RxJS)
    ↓
Component Updates
    ↓
View Re-renders (*.component.html)
```

## 🎯 Key Files Explained

### Core Files

**`main.ts`**
- Application entry point
- Bootstraps AppComponent
- Loads app configuration

**`app.component.ts`**
- Root component
- Contains Header, RouterOutlet, Footer
- Defines app structure

**`app.routes.ts`**
- Route definitions
- Lazy loading configuration
- Guard assignments

**`app.config.ts`**
- Provider configuration
- HTTP client setup
- Router configuration

### Models

**`dish.model.ts`**
```typescript
interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVegetarian: boolean;
  isAvailable: boolean;
  rating?: number;
}
```

**`user.model.ts`**
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  token?: string;
}
```

**`feedback.model.ts`**
```typescript
interface Feedback {
  id?: number;
  name: string;
  email: string;
  phone: string;
  rating: number;
  message: string;
  date?: Date;
}
```

### Services

**`auth.service.ts`**
- User authentication
- JWT token management
- Role-based access control
- Login/logout functionality

**`menu.service.ts`**
- CRUD operations for dishes
- HTTP communication
- State management with BehaviorSubject
- Search and filter logic

**`feedback.service.ts`**
- Feedback submission
- Feedback retrieval
- Feedback management

### Guards

**`auth.guard.ts`**
- `authGuard`: Protects authenticated routes
- `adminGuard`: Protects admin-only routes
- Redirects unauthorized users

## 🎨 Styling Architecture

### Global Styles (`styles.css`)
- CSS variables for theming
- Reset and base styles
- Utility classes
- Animation keyframes

### Component Styles
- Scoped to individual components
- BEM-like naming convention
- Responsive breakpoints
- Hover and transition effects

### Bootstrap Integration
- Bootstrap 5 for layout
- Bootstrap Icons for iconography
- Custom Bootstrap variable overrides

## 🔐 Authentication Flow

```
1. User enters credentials
   ↓
2. LoginComponent validates form
   ↓
3. AuthService.login() called
   ↓
4. Mock JWT token generated
   ↓
5. User stored in localStorage
   ↓
6. BehaviorSubject updated
   ↓
7. Header component reflects auth state
   ↓
8. User redirected to dashboard/home
```

## 🛣️ Routing Strategy

### Route Configuration
- Lazy loading for performance
- Route guards for protection
- Child routes for admin section
- Wildcard route for 404

### Navigation Methods
- `routerLink` directive in templates
- `router.navigate()` in components
- Query parameters for return URLs

## 📊 State Management

### Service-Based State
- BehaviorSubject for reactive state
- Observable streams for data flow
- LocalStorage for persistence

### Component State
- Local component properties
- Form state with ngModel
- Loading and error states

## 🧪 Testing Strategy (Future)

```
Unit Tests
├── Component tests (*.spec.ts)
├── Service tests
└── Guard tests

E2E Tests
├── Navigation flows
├── Form submissions
└── CRUD operations
```

## 🚀 Build Process

### Development Build
```bash
ng serve
```
- Source maps enabled
- No optimization
- Fast rebuild

### Production Build
```bash
ng build --configuration production
```
- Minification
- Tree shaking
- AOT compilation
- Bundle optimization

## 📈 Performance Optimizations

1. **Lazy Loading**: Routes loaded on demand
2. **OnPush Change Detection**: (Can be added)
3. **TrackBy Functions**: For *ngFor loops
4. **Image Optimization**: External CDN (Unsplash)
5. **Code Splitting**: Automatic with lazy loading

## 🔧 Configuration Files

**`angular.json`**
- Build configurations
- Asset paths
- Style and script includes
- Output paths

**`tsconfig.json`**
- TypeScript compiler options
- Module resolution
- Strict mode settings

**`package.json`**
- Dependencies
- Dev dependencies
- NPM scripts
- Project metadata

## 📝 Code Standards

### TypeScript
- Strict type checking
- Interface definitions
- Proper access modifiers
- JSDoc comments

### HTML
- Semantic markup
- Accessibility attributes
- Proper indentation
- Component composition

### CSS
- BEM-like naming
- Mobile-first approach
- CSS variables
- Consistent spacing

## 🎓 Learning Path

1. **Start with**: Models and interfaces
2. **Then explore**: Services and data flow
3. **Next study**: Components and templates
4. **Finally master**: Routing and guards

---

This structure follows Angular best practices and provides a solid foundation for scaling the application.
