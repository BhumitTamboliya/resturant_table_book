# 🚀 HOW TO RUN SMARTDINE - STEP BY STEP GUIDE

## 📍 STEP 1: Open Terminal/Command Prompt

**Windows Users:**
- Press `Windows Key + R`
- Type `cmd` and press Enter
- OR Open PowerShell

**Mac/Linux Users:**
- Press `Cmd + Space` (Mac) or `Ctrl + Alt + T` (Linux)
- Type `terminal` and press Enter

---

## 📂 STEP 2: Navigate to Project Folder

```bash
cd "e:/final year project angular/SmartDine"
```

**OR** if you're in a different location:
```bash
cd path/to/your/SmartDine
```

**Verify you're in the right folder:**
```bash
dir          # Windows
ls           # Mac/Linux
```

You should see files like: `package.json`, `angular.json`, `src/`, etc.

---

## 📦 STEP 3: Install Dependencies (First Time Only)

```bash
npm install
```

**What this does:**
- Downloads all required packages (Angular, Bootstrap, etc.)
- Creates `node_modules` folder
- Takes 2-3 minutes

**Wait until you see:**
```
added XXX packages in XXs
```

---

## ▶️ STEP 4: Start the Application

```bash
npm start
```

**OR**

```bash
ng serve
```

**Wait for this message:**
```
✔ Browser application bundle generation complete.
✔ Compiled successfully.

** Angular Live Development Server is listening on localhost:4200 **
```

---

## 🌐 STEP 5: Open in Browser

Open your web browser and go to:

```
http://localhost:4200/
```

**You should see the SmartDine home page!** 🎉

---

## 🔑 STEP 6: Test Login

### Admin Login (Full Access):
1. Click **"Login"** in the navigation bar
2. Enter:
   - **Username:** `admin`
   - **Password:** `admin123`
3. Click **"Sign In"**
4. You'll be redirected to Admin Dashboard

### User Login:
- **Username:** `user`
- **Password:** `user123`

---

## 🛑 HOW TO STOP THE SERVER

Press `Ctrl + C` in the terminal where the server is running.

---

## 🔄 HOW TO RESTART

If you make changes or encounter issues:

1. Stop the server (`Ctrl + C`)
2. Start again: `npm start`

---

## ⚠️ COMMON ISSUES & SOLUTIONS

### Issue 1: "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/

### Issue 2: "ng is not recognized"
**Solution:** Install Angular CLI:
```bash
npm install -g @angular/cli
```

### Issue 3: Port 4200 already in use
**Solution:** Use a different port:
```bash
ng serve --port 4300
```
Then open: `http://localhost:4300/`

### Issue 4: Dependencies error
**Solution:** Clean install:
```bash
npm cache clean --force
npm install
```

### Issue 5: Page not loading
**Solution:**
1. Clear browser cache (Ctrl + Shift + Delete)
2. Hard refresh (Ctrl + F5)
3. Check console for errors (F12)

---

## 📱 TESTING THE APPLICATION

### 1. Home Page (Default)
- URL: `http://localhost:4200/`
- Features: Hero section, featured dishes, restaurant info

### 2. Menu Page
- URL: `http://localhost:4200/menu`
- Features: Search dishes, filter by category, view all items

### 3. About Page
- URL: `http://localhost:4200/about`
- Features: Restaurant story, team, contact info

### 4. Feedback Page
- URL: `http://localhost:4200/feedback`
- Features: Submit feedback form with validation

### 5. Admin Login
- URL: `http://localhost:4200/admin/login`
- Use: `admin` / `admin123`

### 6. Admin Dashboard
- URL: `http://localhost:4200/admin/dashboard`
- Features: Add/Edit/Delete dishes, view feedbacks

---

## 🎯 QUICK TEST CHECKLIST

✅ Home page loads with featured dishes  
✅ Menu page shows all dishes  
✅ Search works in menu  
✅ Category filter works  
✅ Feedback form validates inputs  
✅ Admin login works  
✅ Admin can add new dish  
✅ Admin can edit dish  
✅ Admin can delete dish  
✅ Responsive on mobile (resize browser)  

---

## 💡 PRO TIPS

1. **Keep terminal open** while working - it shows errors
2. **Use Chrome DevTools** (F12) to debug
3. **Changes auto-reload** - just save your file
4. **Check console** if something doesn't work
5. **Read error messages** - they tell you what's wrong

---

## 🎓 FOR DEMONSTRATION/PRESENTATION

### Demo Flow:
1. **Start:** Show home page
2. **Navigate:** Menu → Search → Filter
3. **Show Form:** Feedback page with validation
4. **Login:** Admin login
5. **CRUD:** Add → Edit → Delete dish
6. **Mobile:** Resize browser to show responsive design

---

## 📞 NEED HELP?

1. Check `README.md` for full documentation
2. Check `PROJECT_STRUCTURE.md` for file locations
3. Check `FEATURES.md` for feature list
4. Check browser console (F12) for errors

---

## ✅ SUCCESS INDICATORS

You'll know it's working when:
- ✅ Terminal shows "Compiled successfully"
- ✅ Browser shows SmartDine home page
- ✅ Navigation menu is visible
- ✅ Featured dishes are displayed
- ✅ No errors in browser console

---

**That's it! Your SmartDine application is now running! 🎉**

**Next:** Check `COMPLETE_FILE_STRUCTURE.md` to see where everything is located.
