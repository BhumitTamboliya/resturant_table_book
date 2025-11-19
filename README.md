# SmartDine - Restaurant Web Application

A complete Angular 17+ restaurant management web application built for the CAP917: Front-End JavaScript Frameworks course project.

## 🎯 Project Overview

SmartDine is a modern, responsive restaurant web application that allows customers to browse menus, provide feedback, and enables administrators to manage menu items through a secure dashboard.

## ✨ Features

### Customer Features
- **Home Page**: Welcome section with restaurant introduction and featured dishes
- **Menu Page**: Browse all dishes with search and category filtering
- **About Page**: Restaurant information, team details, and contact information
- **Feedback Form**: Template-driven form with validation for customer reviews

### Admin Features
- **Secure Login**: JWT-based authentication with role-based access control
- **Dashboard**: Comprehensive admin panel with statistics
- **CRUD Operations**: Add, Edit, and Delete menu items
- **Feedback Management**: View and manage customer feedbacks

## 🛠️ Technologies Used

- **Angular 17+**: Latest Angular framework with standalone components
- **TypeScript**: Type-safe JavaScript for better development experience
- **Bootstrap 5**: Responsive UI framework for modern design
- **Bootstrap Icons**: Icon library for consistent iconography
- **RxJS**: Reactive programming for data management
- **Angular Router**: Client-side routing with lazy loading
- **Angular Forms**: Template-driven forms with validation
- **HTTPClient**: HTTP communication for API calls

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Angular CLI** (v17 or higher) - Install globally:
  ```bash
  npm install -g @angular/cli
  ```

## 🚀 Installation & Setup

### 1. Clone or Download the Project

Navigate to the project directory:
```bash
cd SmartDine
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including Angular, Bootstrap, and other dependencies.

### 3. Run the Development Server

```bash
npm start
```

Or alternatively:
```bash
ng serve
```

The application will be available at: **http://localhost:4200/**

### 4. Build for Production

To create a production build:
```bash
npm run build:prod
```

Or:
```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## 👤 Demo Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Access**: Full dashboard access with CRUD operations

### User Account
- **Username**: `user`
- **Password**: `user123`
- **Access**: Basic user access

## 📁 Project Structure

```
SmartDine/
├── src/
│   ├── app/
│   │   ├── components/          # Reusable components
│   │   │   ├── header/          # Navigation header
│   │   │   ├── footer/          # Footer component
│   │   │   └── dish-card/       # Dish display card
│   │   ├── pages/               # Page components
│   │   │   ├── home/            # Home page
│   │   │   ├── menu/            # Menu listing page
│   │   │   ├── about/           # About page
│   │   │   ├── feedback/        # Feedback form page
│   │   │   └── admin/           # Admin section
│   │   │       ├── login/       # Admin login
│   │   │       └── dashboard/   # Admin dashboard
│   │   ├── services/            # Angular services
│   │   │   ├── auth.service.ts      # Authentication service
│   │   │   ├── menu.service.ts      # Menu CRUD service
│   │   │   └── feedback.service.ts  # Feedback service
│   │   ├── guards/              # Route guards
│   │   │   └── auth.guard.ts    # Authentication guard
│   │   ├── models/              # TypeScript interfaces
│   │   │   ├── dish.model.ts    # Dish interface
│   │   │   ├── user.model.ts    # User interface
│   │   │   └── feedback.model.ts # Feedback interface
│   │   ├── app.component.ts     # Root component
│   │   ├── app.routes.ts        # Route configuration
│   │   └── app.config.ts        # App configuration
│   ├── assets/
│   │   ├── data/
│   │   │   └── menu.json        # Mock menu data
│   │   └── images/              # Image assets
│   ├── styles.css               # Global styles
│   └── index.html               # Main HTML file
├── angular.json                 # Angular configuration
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

## 🎨 Key Angular Concepts Demonstrated

### 1. **Components**
- Standalone components (Angular 17+ feature)
- Component communication using @Input and @Output
- Reusable components (Header, Footer, DishCard)

### 2. **Directives**
- **Structural Directives**:
  - `*ngFor` - Iterating through lists (dishes, feedbacks, categories)
  - `*ngIf` - Conditional rendering (authentication, loading states)
  - `*ngSwitch` - Conditional content switching
- **Attribute Directives**:
  - `ngClass` - Dynamic CSS classes
  - `ngStyle` - Dynamic inline styles
  - `ngModel` - Two-way data binding

### 3. **Services & Dependency Injection**
- `AuthService` - User authentication and JWT management
- `MenuService` - Menu CRUD operations with HTTPClient
- `FeedbackService` - Feedback management
- Singleton services with `providedIn: 'root'`

### 4. **Routing**
- Lazy loading with `loadComponent`
- Route guards (`authGuard`, `adminGuard`)
- Child routes for admin section
- Route parameters and query parameters
- `routerLink` for navigation
- `routerOutlet` for component rendering

### 5. **Forms**
- **Template-Driven Forms**:
  - Two-way binding with `ngModel`
  - Form validation (required, email, pattern, minlength)
  - Custom validation messages
  - Form state tracking (touched, dirty, valid)

### 6. **HTTP Communication**
- HTTPClient for API calls
- Observable pattern with RxJS
- Error handling with catchError
- Mock data with local JSON file

### 7. **State Management**
- BehaviorSubject for state management
- Observable streams for reactive data flow
- Service-based state management

### 8. **Authentication & Authorization**
- JWT token generation (mock implementation)
- Role-based access control (Admin/User)
- Route protection with guards
- LocalStorage for token persistence

## 🎯 CAP917 Syllabus Coverage

This project covers all requirements from the CAP917 syllabus:

✅ **TypeScript & Angular CLI** - Full TypeScript implementation with Angular CLI  
✅ **MVC Design Pattern** - Clear separation of Models, Views, and Controllers  
✅ **Component Architecture** - Multiple reusable and page components  
✅ **Routing & Navigation** - Complete routing setup with guards  
✅ **Directives** - Extensive use of *ngFor, *ngIf, ngClass, ngStyle  
✅ **Two-Way Binding** - ngModel in forms  
✅ **Services** - Multiple services for business logic  
✅ **HTTPClient** - API communication for CRUD operations  
✅ **Forms & Validation** - Template-driven forms with comprehensive validation  
✅ **Bootstrap Integration** - Responsive design with Bootstrap 5  
✅ **Authentication** - JWT-based authentication with role checks  
✅ **Error Handling** - HTTP error handling and user feedback  

## 🌐 Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase:
```bash
firebase init hosting
```

4. Build the project:
```bash
npm run build:prod
```

5. Deploy:
```bash
firebase deploy
```

### Deploy to GitHub Pages

1. Install Angular GitHub Pages deployer:
```bash
npm install -g angular-cli-ghpages
```

2. Build with base href:
```bash
ng build --configuration production --base-href "https://yourusername.github.io/SmartDine/"
```

3. Deploy:
```bash
npx angular-cli-ghpages --dir=dist/smart-dine/browser
```

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)
- 🖥️ Large screens (1440px and up)

## 🔒 Security Features

- JWT-based authentication
- Route guards for protected routes
- Role-based access control
- Password visibility toggle
- Input validation and sanitization
- Secure token storage in localStorage

## 🐛 Known Limitations

- Mock authentication (no real backend)
- In-memory data storage (resets on refresh)
- Mock JWT tokens (for demonstration only)
- Images loaded from external URLs (Unsplash)

## 🚀 Future Enhancements

- Connect to real backend API
- Implement real JWT authentication
- Add user registration
- Implement order management
- Add payment gateway integration
- Real-time notifications
- Advanced search and filters
- Multi-language support

## 📝 Code Comments

All code files include comprehensive comments explaining:
- Component purpose and functionality
- Method descriptions
- Service operations
- Directive usage
- Routing configuration
- Form validation logic

## 🤝 Contributing

This is a student project for CAP917. For any questions or suggestions, please contact the project maintainer.

## 📄 License

This project is created for educational purposes as part of the CAP917 course.

## 👨‍💻 Author

Created as part of CAP917: Front-End JavaScript Frameworks course project.

---

## 📞 Support

For any issues or questions:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify Node.js and Angular CLI versions
4. Clear browser cache and restart the dev server

**Happy Coding! 🎉**
