# 📁 SMARTDINE - COMPLETE FILE STRUCTURE & LOCATIONS

## 🗂️ FULL PROJECT TREE

```
SmartDine/                                          ← ROOT FOLDER
│
├── 📄 package.json                                 ← Dependencies list
├── 📄 angular.json                                 ← Angular configuration
├── 📄 tsconfig.json                                ← TypeScript config
├── 📄 tsconfig.app.json                            ← App TypeScript config
├── 📄 tsconfig.spec.json                           ← Test TypeScript config
│
├── 📄 README.md                                    ← Main documentation
├── 📄 QUICKSTART.md                                ← Quick start guide
├── 📄 HOW_TO_RUN.md                                ← How to run (this file)
├── 📄 COMPLETE_FILE_STRUCTURE.md                   ← File structure (this file)
├── 📄 PROJECT_STRUCTURE.md                         ← Architecture docs
├── 📄 FEATURES.md                                  ← Features list
├── 📄 DEPLOYMENT.md                                ← Deployment guide
├── 📄 SETUP_INSTRUCTIONS.txt                       ← Setup instructions
│
├── 📄 .gitignore                                   ← Git ignore rules
├── 📄 .editorconfig                                ← Editor config
├── 📄 firebase.json                                ← Firebase config
├── 📄 .firebaserc                                  ← Firebase project
│
├── 📁 node_modules/                                ← Installed packages (created after npm install)
│
└── 📁 src/                                         ← SOURCE CODE FOLDER
    │
    ├── 📄 index.html                               ← Main HTML file
    ├── 📄 main.ts                                  ← Application entry point
    ├── 📄 styles.css                               ← Global styles
    ├── 📄 favicon.ico                              ← Website icon
    │
    ├── 📁 app/                                     ← APPLICATION CODE
    │   │
    │   ├── 📄 app.component.ts                     ← Root component (TypeScript)
    │   ├── 📄 app.component.html                   ← Root template (HTML)
    │   ├── 📄 app.component.css                    ← Root styles (CSS)
    │   ├── 📄 app.routes.ts                        ← Route configuration
    │   ├── 📄 app.config.ts                        ← App configuration
    │   │
    │   ├── 📁 components/                          ← REUSABLE COMPONENTS
    │   │   │
    │   │   ├── 📁 header/                          ← Header Component
    │   │   │   ├── 📄 header.component.ts          ← Header logic
    │   │   │   ├── 📄 header.component.html        ← Header template
    │   │   │   └── 📄 header.component.css         ← Header styles
    │   │   │
    │   │   ├── 📁 footer/                          ← Footer Component
    │   │   │   ├── 📄 footer.component.ts          ← Footer logic
    │   │   │   ├── 📄 footer.component.html        ← Footer template
    │   │   │   └── 📄 footer.component.css         ← Footer styles
    │   │   │
    │   │   └── 📁 dish-card/                       ← Dish Card Component
    │   │       ├── 📄 dish-card.component.ts       ← Dish card logic
    │   │       ├── 📄 dish-card.component.html     ← Dish card template
    │   │       └── 📄 dish-card.component.css      ← Dish card styles
    │   │
    │   ├── 📁 pages/                               ← PAGE COMPONENTS
    │   │   │
    │   │   ├── 📁 home/                            ← Home Page
    │   │   │   ├── 📄 home.component.ts            ← Home logic
    │   │   │   ├── 📄 home.component.html          ← Home template
    │   │   │   └── 📄 home.component.css           ← Home styles
    │   │   │
    │   │   ├── 📁 menu/                            ← Menu Page
    │   │   │   ├── 📄 menu.component.ts            ← Menu logic
    │   │   │   ├── 📄 menu.component.html          ← Menu template
    │   │   │   └── 📄 menu.component.css           ← Menu styles
    │   │   │
    │   │   ├── 📁 about/                           ← About Page
    │   │   │   ├── 📄 about.component.ts           ← About logic
    │   │   │   ├── 📄 about.component.html         ← About template
    │   │   │   └── 📄 about.component.css          ← About styles
    │   │   │
    │   │   ├── 📁 feedback/                        ← Feedback Page
    │   │   │   ├── 📄 feedback.component.ts        ← Feedback logic
    │   │   │   ├── 📄 feedback.component.html      ← Feedback template
    │   │   │   └── 📄 feedback.component.css       ← Feedback styles
    │   │   │
    │   │   └── 📁 admin/                           ← Admin Section
    │   │       │
    │   │       ├── 📁 login/                       ← Admin Login
    │   │       │   ├── 📄 login.component.ts       ← Login logic
    │   │       │   ├── 📄 login.component.html     ← Login template
    │   │       │   └── 📄 login.component.css      ← Login styles
    │   │       │
    │   │       └── 📁 dashboard/                   ← Admin Dashboard
    │   │           ├── 📄 dashboard.component.ts   ← Dashboard logic
    │   │           ├── 📄 dashboard.component.html ← Dashboard template
    │   │           └── 📄 dashboard.component.css  ← Dashboard styles
    │   │
    │   ├── 📁 services/                            ← SERVICES (Business Logic)
    │   │   ├── 📄 auth.service.ts                  ← Authentication service
    │   │   ├── 📄 menu.service.ts                  ← Menu CRUD service
    │   │   └── 📄 feedback.service.ts              ← Feedback service
    │   │
    │   ├── 📁 guards/                              ← ROUTE GUARDS
    │   │   └── 📄 auth.guard.ts                    ← Auth & Admin guards
    │   │
    │   └── 📁 models/                              ← DATA MODELS (Interfaces)
    │       ├── 📄 dish.model.ts                    ← Dish interface
    │       ├── 📄 user.model.ts                    ← User interface
    │       └── 📄 feedback.model.ts                ← Feedback interface
    │
    └── 📁 assets/                                  ← STATIC ASSETS
        ├── 📁 data/
        │   └── 📄 menu.json                        ← Mock menu data (18 dishes)
        └── 📁 images/
            └── 📄 placeholder.jpg                  ← Placeholder image
```

---

## 🎯 WHERE TO FIND EACH FEATURE

### 🏠 HOME PAGE
**Location:** `src/app/pages/home/`
- **Logic:** `home.component.ts`
- **Template:** `home.component.html`
- **Styles:** `home.component.css`

**Features:**
- Hero section with welcome message
- Featured dishes (top 3)
- Why Choose Us section
- Restaurant story preview

---

### 🍽️ MENU PAGE
**Location:** `src/app/pages/menu/`
- **Logic:** `menu.component.ts`
- **Template:** `menu.component.html`
- **Styles:** `menu.component.css`

**Features:**
- Display all dishes
- Search functionality
- Category filtering
- Responsive grid layout

---

### ℹ️ ABOUT PAGE
**Location:** `src/app/pages/about/`
- **Logic:** `about.component.ts`
- **Template:** `about.component.html`
- **Styles:** `about.component.css`

**Features:**
- Restaurant story
- Mission & vision
- Team members
- Statistics
- Contact information

---

### 💬 FEEDBACK PAGE
**Location:** `src/app/pages/feedback/`
- **Logic:** `feedback.component.ts`
- **Template:** `feedback.component.html`
- **Styles:** `feedback.component.css`

**Features:**
- Template-driven form
- Form validation (name, email, phone, rating, message)
- Two-way binding with ngModel
- Success/error messages
- Star rating system

---

### 🔐 ADMIN LOGIN
**Location:** `src/app/pages/admin/login/`
- **Logic:** `login.component.ts`
- **Template:** `login.component.html`
- **Styles:** `login.component.css`

**Features:**
- Login form with validation
- Password visibility toggle
- Demo credentials display
- JWT token generation
- Role-based authentication

**Demo Credentials:**
- Admin: `admin` / `admin123`
- User: `user` / `user123`

---

### 📊 ADMIN DASHBOARD
**Location:** `src/app/pages/admin/dashboard/`
- **Logic:** `dashboard.component.ts`
- **Template:** `dashboard.component.html`
- **Styles:** `dashboard.component.css`

**Features:**
- Statistics cards (4 metrics)
- Tabbed interface (Dishes / Feedbacks)
- **CRUD Operations:**
  - ✅ **Create:** Add new dishes
  - ✅ **Read:** View all dishes
  - ✅ **Update:** Edit existing dishes
  - ✅ **Delete:** Remove dishes
- Feedback management
- Modal form for add/edit

---

### 🧩 REUSABLE COMPONENTS

#### 📌 Header Component
**Location:** `src/app/components/header/`
- Navigation bar
- Authentication state display
- Mobile responsive menu
- Logout functionality

#### 📌 Footer Component
**Location:** `src/app/components/footer/`
- Restaurant information
- Social media links
- Quick navigation
- Contact details

#### 📌 Dish Card Component
**Location:** `src/app/components/dish-card/`
- Reusable dish display
- Vegetarian badge
- Availability badge
- Star rating
- Admin controls (edit/delete)

---

## 🔧 SERVICES (Business Logic)

### 🔐 Authentication Service
**Location:** `src/app/services/auth.service.ts`

**Methods:**
- `login()` - User login
- `logout()` - User logout
- `isAuthenticated()` - Check if logged in
- `isAdmin()` - Check if user is admin
- `currentUser` - Observable of current user

---

### 🍽️ Menu Service
**Location:** `src/app/services/menu.service.ts`

**Methods:**
- `getDishes()` - Get all dishes
- `getDishById(id)` - Get single dish
- `getDishesByCategory(category)` - Filter by category
- `addDish(dish)` - Add new dish (Admin)
- `updateDish(id, dish)` - Update dish (Admin)
- `deleteDish(id)` - Delete dish (Admin)
- `searchDishes(term)` - Search dishes

---

### 💬 Feedback Service
**Location:** `src/app/services/feedback.service.ts`

**Methods:**
- `submitFeedback(feedback)` - Submit feedback
- `getAllFeedback()` - Get all feedbacks (Admin)
- `getFeedbackById(id)` - Get single feedback
- `deleteFeedback(id)` - Delete feedback (Admin)

---

## 🛡️ ROUTE GUARDS

**Location:** `src/app/guards/auth.guard.ts`

**Guards:**
- `authGuard` - Protects authenticated routes
- `adminGuard` - Protects admin-only routes

**Usage:**
- Admin Dashboard is protected by `adminGuard`
- Redirects unauthorized users

---

## 📊 DATA MODELS

### Dish Model
**Location:** `src/app/models/dish.model.ts`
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

### User Model
**Location:** `src/app/models/user.model.ts`
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'user';
  token?: string;
}
```

### Feedback Model
**Location:** `src/app/models/feedback.model.ts`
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

---

## 📦 MOCK DATA

**Location:** `src/assets/data/menu.json`

**Contains:**
- 18 sample dishes
- Multiple categories (Appetizer, Main Course, Dessert, Beverage, Special)
- Realistic prices
- High-quality images from Unsplash
- Ratings for each dish

---

## 🎨 STYLING

### Global Styles
**Location:** `src/styles.css`
- CSS variables for theming
- Reset and base styles
- Utility classes
- Animations
- Responsive breakpoints

### Bootstrap Integration
**Location:** `angular.json` (configured)
- Bootstrap 5.3.2
- Bootstrap Icons
- Responsive grid system

---

## 🛣️ ROUTING

**Location:** `src/app/app.routes.ts`

**Routes:**
- `/` → Home Page
- `/menu` → Menu Page
- `/about` → About Page
- `/feedback` → Feedback Page
- `/admin/login` → Admin Login
- `/admin/dashboard` → Admin Dashboard (Protected)

---

## 📚 DOCUMENTATION FILES

All located in root folder:

1. **README.md** - Complete documentation
2. **QUICKSTART.md** - 5-minute setup
3. **HOW_TO_RUN.md** - Step-by-step run guide
4. **COMPLETE_FILE_STRUCTURE.md** - This file
5. **PROJECT_STRUCTURE.md** - Architecture details
6. **FEATURES.md** - Feature list
7. **DEPLOYMENT.md** - Deployment instructions
8. **SETUP_INSTRUCTIONS.txt** - Text format setup

---

## 🎯 QUICK REFERENCE

### Want to modify the Home page?
→ Go to: `src/app/pages/home/home.component.html`

### Want to add more dishes?
→ Edit: `src/assets/data/menu.json`

### Want to change colors?
→ Edit: `src/styles.css` (CSS variables at top)

### Want to modify navigation?
→ Go to: `src/app/components/header/header.component.html`

### Want to add new routes?
→ Edit: `src/app/app.routes.ts`

### Want to modify login logic?
→ Go to: `src/app/services/auth.service.ts`

---

## 📊 FILE COUNT SUMMARY

- **Total Files:** 60+
- **Components:** 9 (3 reusable + 6 pages)
- **Services:** 3
- **Guards:** 2
- **Models:** 3
- **Documentation:** 8
- **Configuration:** 7

---

## 💡 TIPS FOR NAVIGATION

1. **Use VS Code:** Install "Angular Language Service" extension
2. **Search Files:** Press `Ctrl + P` in VS Code
3. **Find in Files:** Press `Ctrl + Shift + F`
4. **File Explorer:** Left sidebar in VS Code
5. **Terminal:** Press `Ctrl + ` (backtick)

---

**Now you know exactly where everything is! 🎉**

**Next Step:** Run the project using `HOW_TO_RUN.md` guide!
