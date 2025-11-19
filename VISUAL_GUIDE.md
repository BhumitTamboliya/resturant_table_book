# 🎨 SMARTDINE - VISUAL GUIDE

## 🚀 HOW TO RUN (SIMPLE 3 STEPS)

```
┌─────────────────────────────────────────────────────────────┐
│  STEP 1: Open Terminal/Command Prompt                       │
│  --------------------------------------------------------   │
│  Windows: Press Win+R, type "cmd", press Enter             │
│  Mac: Press Cmd+Space, type "terminal", press Enter        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  STEP 2: Navigate to Project & Install                      │
│  --------------------------------------------------------   │
│  cd "e:/final year project angular/SmartDine"              │
│  npm install                    (First time only)           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  STEP 3: Start the Server                                   │
│  --------------------------------------------------------   │
│  npm start                                                  │
│                                                             │
│  Wait for: "Compiled successfully"                          │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  🌐 Open Browser: http://localhost:4200/                    │
│                                                             │
│  ✅ You should see SmartDine Home Page!                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 PROJECT FOLDER STRUCTURE (VISUAL)

```
SmartDine/
│
├── 📚 DOCUMENTATION (Read these!)
│   ├── README.md                    ← Start here! Main docs
│   ├── HOW_TO_RUN.md               ← How to run (detailed)
│   ├── COMPLETE_FILE_STRUCTURE.md  ← Where is everything
│   ├── QUICKSTART.md               ← 5-minute guide
│   ├── FEATURES.md                 ← What's included
│   └── DEPLOYMENT.md               ← How to deploy
│
├── ⚙️ CONFIGURATION FILES
│   ├── package.json                ← Dependencies
│   ├── angular.json                ← Angular config
│   └── tsconfig.json               ← TypeScript config
│
└── 📂 src/                         ← YOUR CODE IS HERE!
    │
    ├── 📂 app/                     ← MAIN APPLICATION
    │   │
    │   ├── 🧩 components/          ← REUSABLE PARTS
    │   │   ├── header/             ← Navigation bar
    │   │   ├── footer/             ← Bottom section
    │   │   └── dish-card/          ← Dish display card
    │   │
    │   ├── 📄 pages/               ← YOUR PAGES
    │   │   ├── home/               ← Home page (/)
    │   │   ├── menu/               ← Menu page (/menu)
    │   │   ├── about/              ← About page (/about)
    │   │   ├── feedback/           ← Feedback form (/feedback)
    │   │   └── admin/
    │   │       ├── login/          ← Admin login
    │   │       └── dashboard/      ← Admin panel (CRUD)
    │   │
    │   ├── 🔧 services/            ← BUSINESS LOGIC
    │   │   ├── auth.service.ts     ← Login/logout
    │   │   ├── menu.service.ts     ← Dish operations
    │   │   └── feedback.service.ts ← Feedback handling
    │   │
    │   ├── 🛡️ guards/              ← ROUTE PROTECTION
    │   │   └── auth.guard.ts       ← Protect admin routes
    │   │
    │   └── 📊 models/              ← DATA STRUCTURES
    │       ├── dish.model.ts       ← Dish interface
    │       ├── user.model.ts       ← User interface
    │       └── feedback.model.ts   ← Feedback interface
    │
    └── 📂 assets/                  ← STATIC FILES
        └── data/
            └── menu.json           ← 18 sample dishes
```

---

## 🗺️ APPLICATION FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────┐
│                    USER OPENS BROWSER                        │
│                  http://localhost:4200/                      │
└──────────────────────────┬──────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   APP COMPONENT LOADS                        │
│              (src/app/app.component.ts)                      │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              HEADER (Navigation)                    │    │
│  │        Home | Menu | About | Feedback | Login      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           ROUTER OUTLET (Main Content)             │    │
│  │                                                     │    │
│  │  Shows different pages based on URL:               │    │
│  │  • / → Home Page                                   │    │
│  │  • /menu → Menu Page                               │    │
│  │  • /about → About Page                             │    │
│  │  • /feedback → Feedback Page                       │    │
│  │  • /admin/login → Login Page                       │    │
│  │  • /admin/dashboard → Dashboard (Protected)        │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              FOOTER (Bottom Info)                   │    │
│  │     Contact | Social Links | Quick Links           │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 FEATURE LOCATIONS MAP

```
┌─────────────────────────────────────────────────────────────┐
│  FEATURE: Home Page with Featured Dishes                    │
│  --------------------------------------------------------   │
│  📂 Location: src/app/pages/home/                           │
│  📄 Files:                                                  │
│     • home.component.ts      (Logic)                        │
│     • home.component.html    (Template)                     │
│     • home.component.css     (Styles)                       │
│  🔗 URL: http://localhost:4200/                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FEATURE: Menu with Search & Filter                         │
│  --------------------------------------------------------   │
│  📂 Location: src/app/pages/menu/                           │
│  📄 Files:                                                  │
│     • menu.component.ts      (Logic + Search/Filter)        │
│     • menu.component.html    (Template with *ngFor)         │
│     • menu.component.css     (Styles)                       │
│  🔗 URL: http://localhost:4200/menu                         │
│  ✨ Uses: *ngFor, *ngIf, ngModel, filtering                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FEATURE: About Page (Restaurant Info)                      │
│  --------------------------------------------------------   │
│  📂 Location: src/app/pages/about/                          │
│  📄 Files:                                                  │
│     • about.component.ts     (Data)                         │
│     • about.component.html   (Template)                     │
│     • about.component.css    (Styles)                       │
│  🔗 URL: http://localhost:4200/about                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FEATURE: Feedback Form with Validation                     │
│  --------------------------------------------------------   │
│  📂 Location: src/app/pages/feedback/                       │
│  📄 Files:                                                  │
│     • feedback.component.ts   (Form logic)                  │
│     • feedback.component.html (Template-driven form)        │
│     • feedback.component.css  (Styles)                      │
│  🔗 URL: http://localhost:4200/feedback                     │
│  ✨ Uses: ngModel, form validation, two-way binding        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FEATURE: Admin Login (Authentication)                      │
│  --------------------------------------------------------   │
│  📂 Location: src/app/pages/admin/login/                    │
│  📄 Files:                                                  │
│     • login.component.ts     (Login logic)                  │
│     • login.component.html   (Login form)                   │
│     • login.component.css    (Styles)                       │
│  🔗 URL: http://localhost:4200/admin/login                  │
│  🔑 Credentials: admin/admin123 or user/user123            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FEATURE: Admin Dashboard (CRUD Operations)                 │
│  --------------------------------------------------------   │
│  📂 Location: src/app/pages/admin/dashboard/                │
│  📄 Files:                                                  │
│     • dashboard.component.ts   (CRUD logic)                 │
│     • dashboard.component.html (Dashboard UI)               │
│     • dashboard.component.css  (Styles)                     │
│  🔗 URL: http://localhost:4200/admin/dashboard              │
│  🔒 Protected: Need admin login                             │
│  ✨ Features:                                               │
│     • ✅ CREATE: Add new dishes                            │
│     • ✅ READ: View all dishes                             │
│     • ✅ UPDATE: Edit dishes                               │
│     • ✅ DELETE: Remove dishes                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 SERVICES (BACKEND LOGIC)

```
┌─────────────────────────────────────────────────────────────┐
│  🔐 AUTH SERVICE                                            │
│  --------------------------------------------------------   │
│  📂 Location: src/app/services/auth.service.ts              │
│  🎯 Purpose: Handle user authentication                     │
│  📋 Methods:                                                │
│     • login(username, password)  → Login user              │
│     • logout()                   → Logout user             │
│     • isAuthenticated()          → Check if logged in      │
│     • isAdmin()                  → Check if admin          │
│  💾 Storage: localStorage (JWT token)                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  🍽️ MENU SERVICE                                            │
│  --------------------------------------------------------   │
│  📂 Location: src/app/services/menu.service.ts              │
│  🎯 Purpose: Manage dishes (CRUD operations)                │
│  📋 Methods:                                                │
│     • getDishes()                → Get all dishes          │
│     • getDishById(id)            → Get one dish            │
│     • addDish(dish)              → Add new dish            │
│     • updateDish(id, dish)       → Update dish             │
│     • deleteDish(id)             → Delete dish             │
│     • searchDishes(term)         → Search dishes           │
│  📊 Data Source: assets/data/menu.json                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  💬 FEEDBACK SERVICE                                        │
│  --------------------------------------------------------   │
│  📂 Location: src/app/services/feedback.service.ts          │
│  🎯 Purpose: Handle customer feedback                       │
│  📋 Methods:                                                │
│     • submitFeedback(feedback)   → Submit feedback         │
│     • getAllFeedback()           → Get all (admin)         │
│     • deleteFeedback(id)         → Delete (admin)          │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛡️ ROUTE GUARDS (SECURITY)

```
┌─────────────────────────────────────────────────────────────┐
│  🔒 AUTHENTICATION GUARDS                                   │
│  --------------------------------------------------------   │
│  📂 Location: src/app/guards/auth.guard.ts                  │
│                                                             │
│  1️⃣ authGuard                                              │
│     • Protects routes that need login                      │
│     • Redirects to login if not authenticated              │
│                                                             │
│  2️⃣ adminGuard                                             │
│     • Protects admin-only routes                           │
│     • Checks if user has admin role                        │
│     • Redirects to home if not admin                       │
│                                                             │
│  🔐 Protected Routes:                                       │
│     • /admin/dashboard → Uses adminGuard                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 DATA MODELS (INTERFACES)

```
┌─────────────────────────────────────────────────────────────┐
│  📂 Location: src/app/models/                               │
│                                                             │
│  1️⃣ dish.model.ts                                          │
│     interface Dish {                                        │
│       id: number;                                           │
│       name: string;                                         │
│       description: string;                                  │
│       price: number;                                        │
│       image: string;                                        │
│       category: string;                                     │
│       isVegetarian: boolean;                                │
│       isAvailable: boolean;                                 │
│       rating?: number;                                      │
│     }                                                       │
│                                                             │
│  2️⃣ user.model.ts                                          │
│     interface User {                                        │
│       id: number;                                           │
│       username: string;                                     │
│       email: string;                                        │
│       role: 'admin' | 'user';                              │
│       token?: string;                                       │
│     }                                                       │
│                                                             │
│  3️⃣ feedback.model.ts                                      │
│     interface Feedback {                                    │
│       id?: number;                                          │
│       name: string;                                         │
│       email: string;                                        │
│       phone: string;                                        │
│       rating: number;                                       │
│       message: string;                                      │
│       date?: Date;                                          │
│     }                                                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 ANGULAR DIRECTIVES USED

```
┌─────────────────────────────────────────────────────────────┐
│  DIRECTIVE: *ngFor (Loop through arrays)                    │
│  --------------------------------------------------------   │
│  📍 Used in:                                                │
│     • Menu page → Display all dishes                        │
│     • Home page → Display featured dishes                   │
│     • Dashboard → Display dishes and feedbacks              │
│     • About page → Display team members, stats              │
│                                                             │
│  📝 Example:                                                │
│     <div *ngFor="let dish of dishes">                       │
│       {{ dish.name }}                                       │
│     </div>                                                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  DIRECTIVE: *ngIf (Conditional rendering)                   │
│  --------------------------------------------------------   │
│  📍 Used in:                                                │
│     • Show/hide admin controls                              │
│     • Display loading states                                │
│     • Show error messages                                   │
│     • Conditional navigation items                          │
│                                                             │
│  📝 Example:                                                │
│     <div *ngIf="isAdmin()">                                 │
│       Admin Dashboard Link                                  │
│     </div>                                                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  DIRECTIVE: ngModel (Two-way binding)                       │
│  --------------------------------------------------------   │
│  📍 Used in:                                                │
│     • Feedback form → All input fields                      │
│     • Menu page → Search input                              │
│     • Login form → Username and password                    │
│     • Dashboard → Add/Edit dish form                        │
│                                                             │
│  📝 Example:                                                │
│     <input [(ngModel)]="searchTerm">                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  DIRECTIVE: ngClass (Dynamic CSS classes)                   │
│  --------------------------------------------------------   │
│  📍 Used in:                                                │
│     • Active navigation links                               │
│     • Form validation states                                │
│     • Button states                                         │
│                                                             │
│  📝 Example:                                                │
│     <button [ngClass]="{'active': isActive}">               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  DIRECTIVE: ngStyle (Dynamic inline styles)                 │
│  --------------------------------------------------------   │
│  📍 Used in:                                                │
│     • Star ratings (color based on rating)                  │
│     • Dynamic colors                                        │
│                                                             │
│  📝 Example:                                                │
│     <i [ngStyle]="{'color': getColor()}"></i>               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 QUICK TESTING GUIDE

```
┌─────────────────────────────────────────────────────────────┐
│  TEST 1: Home Page                                          │
│  --------------------------------------------------------   │
│  1. Open http://localhost:4200/                             │
│  2. ✅ See hero section                                     │
│  3. ✅ See 3 featured dishes                                │
│  4. ✅ See "Why Choose Us" section                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  TEST 2: Menu Page                                          │
│  --------------------------------------------------------   │
│  1. Click "Menu" in navigation                              │
│  2. ✅ See all 18 dishes                                    │
│  3. Type "pizza" in search → ✅ See filtered results        │
│  4. Click "Dessert" category → ✅ See only desserts         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  TEST 3: Feedback Form                                      │
│  --------------------------------------------------------   │
│  1. Click "Feedback" in navigation                          │
│  2. Try submitting empty → ✅ See validation errors         │
│  3. Fill all fields correctly                               │
│  4. Submit → ✅ See success message                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  TEST 4: Admin CRUD Operations                              │
│  --------------------------------------------------------   │
│  1. Click "Login" → Enter admin/admin123                    │
│  2. ✅ Redirected to dashboard                              │
│  3. Click "Add New Dish" → Fill form → ✅ Dish added        │
│  4. Click edit icon → Modify → ✅ Dish updated              │
│  5. Click delete icon → Confirm → ✅ Dish deleted           │
└─────────────────────────────────────────────────────────────┘
```

---

## 📚 DOCUMENTATION GUIDE

```
┌─────────────────────────────────────────────────────────────┐
│  READ THESE FILES IN ORDER:                                 │
│  --------------------------------------------------------   │
│  1️⃣ HOW_TO_RUN.md                                          │
│     → How to start the application                          │
│                                                             │
│  2️⃣ COMPLETE_FILE_STRUCTURE.md                             │
│     → Where everything is located                           │
│                                                             │
│  3️⃣ FEATURES.md                                            │
│     → What features are included                            │
│                                                             │
│  4️⃣ README.md                                              │
│     → Complete project documentation                        │
│                                                             │
│  5️⃣ DEPLOYMENT.md                                          │
│     → How to deploy to production                           │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎉 YOU'RE ALL SET!

```
✅ Project structure is clear
✅ You know where each feature is
✅ You know how to run the project
✅ You know how to test features
✅ You have all documentation

🚀 Next Step: Run the project!
   → Open terminal
   → cd SmartDine
   → npm install
   → npm start
   → Open http://localhost:4200/
```

---

**Happy Coding! 🎊**
