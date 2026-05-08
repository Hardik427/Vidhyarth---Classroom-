### 🧠 Problems Faced During Teacher Dashboard Development (Vidhyarth)

---

#### ✅ 1. **Hydration Mismatch Error**
- **Issue:** React threw a hydration error due to differences between server-rendered and client-rendered HTML.
- **Cause:** Client-only values like `Date.now()` or `toLocaleDateString()` were used during SSR.
- **Fix:** Moved date formatting (like `createdAt`) to the client side only after `useEffect`.

---

#### ✅ 2. **Auth Not Resolved Before Redirect**
- **Issue:** User was redirected to `/login` even when logged in.
- **Cause:** `isLoggedIn` was false during initial render before the `checkAuth()` completed.
- **Fix:** Added `if (isLoggedIn === null) return;` check in `useEffect` to wait for auth resolution.

---

#### ✅ 3. **Context Data Not Updating Immediately**
- **Issue:** Role or isLoggedIn wasn’t available immediately on dashboard.
- **Cause:** The state was being set asynchronously in `checkAuth()`.
- **Fix:** Handled null or empty defaults initially and waited for values to be set.

---

#### ✅ 4. **Dashboard Layout Including Navbar/Footer**
- **Issue:** Teacher dashboard had the public `Navbar` and `Footer`.
- **Fix:** Created a layout-only route (`/app/(dashboard)/layout.tsx`) without public Navbar/Footer, and nested the dashboard page inside it.

---

#### ✅ 5. **Sidebar Not Matching Theme**
- **Issue:** Provided sidebar didn’t match the emerald/sky blue theme.
- **Fix:** Sidebar was custom built using Tailwind + icons to match the theme.

---

#### ✅ 6. **MongoDB Buffer Timeout Error**
- **Issue:** `users.findOne()` timed out.
- **Cause:** MongoDB wasn’t connected.
- **Fix:** Ensured `connectDB()` was called inside every API route (like `/api/me`) and added proper check for `readyState`.

---

#### ✅ 7. **Route Nesting for Dashboard**
- **Issue:** Wanted isolated layout for teacher dashboard without global components.
- **Fix:** Used Next.js nested layouts via `(dashboard)` folder in `app/` and moved dashboard routes inside it.

---

#### ✅ 8. **Navigation After Layout Split**
- **Issue:** Unsure how to route after layout was split.
- **Fix:** Used `Link` or `router.push('/app/dashboard/teacher')` to navigate to the new dashboard route.

---

#### ✅ 9. **Empty Return in useEffect**
- **Question:** What does an empty `return` do in `useEffect`?
- **Answer:** It prevents running cleanup logic. Returning nothing is equivalent to `undefined` cleanup.

---

You can continue appending below as you build more features:

