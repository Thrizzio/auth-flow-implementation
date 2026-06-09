# AUTH-BUGS.md

## Project

VaultApp Authentication Audit & Fix

---

# Move 1 — Observed Behaviours (Before Any Fixes)

## Test 1 — Direct Access to Dashboard

**Action:**
Opened application in an incognito window and navigated directly to `/dashboard`.

**Observed Behaviour:**
Dashboard page rendered successfully without requiring login.

**Expected Behaviour:**
Unauthenticated users should be redirected to `/login`.

---

## Test 2 — Direct Access to Settings

**Action:**
Navigated directly to `/settings`.

**Observed Behaviour:**
Settings page rendered without authentication.

**Expected Behaviour:**
User should be redirected to `/login`.

---

## Test 3 — Direct Access to Profile

**Action:**
Navigated directly to `/profile`.

**Observed Behaviour:**
Profile page rendered without authentication.

**Expected Behaviour:**
User should be redirected to `/login`.

---

## Test 4 — Login Persistence

**Action:**

1. Logged into the application.
2. Navigated to Dashboard.
3. Refreshed the browser.

**Observed Behaviour:**
User was logged out after refresh.

**Expected Behaviour:**
Authentication should persist after refresh.

---

## Test 5 — Navbar Behaviour

**Action:**

1. Logged into application.
2. Observed Navbar.
3. Logged out.

**Observed Behaviour:**
Navbar did not correctly update according to authentication state.

**Expected Behaviour:**

* Logged in → Show user information + Logout.
* Logged out → Show Login.

---

# Root Cause Analysis

---

## Bug 1 — AuthProvider Not Properly Wired

### Problem

AuthContext exists but is not properly wrapping the application.

### Impact

Components consuming auth state either:

* Receive undefined values
* Receive stale values
* Cannot react to authentication updates

### Root Cause

`AuthProvider` is missing from `main.jsx` or wraps the wrong subtree.

### Affected Files

* `src/main.jsx`
* `src/context/AuthContext.jsx`

---

## Bug 2 — Token Persistence Missing

### Problem

Authentication state only exists in React memory.

### Impact

Refreshing the page resets authentication.

### Root Cause

Missing localStorage synchronization:

* login() does not persist token
* logout() does not clear storage
* useEffect does not restore state on startup

### Affected Files

* `src/context/AuthContext.jsx`

---

## Bug 3 — Protected Routes Missing

### Problem

Private routes are rendered directly.

### Impact

Anyone can access protected pages simply by typing the URL.

### Root Cause

No ProtectedRoute component exists between Router and private pages.

### Affected Files

* `src/App.jsx`

---

## Bug 4 — Navbar Not Connected To Auth State

### Problem

Navbar renders static links.

### Impact

UI does not reflect authentication status.

### Root Cause

Navbar does not consume AuthContext state.

### Affected Files

* `src/components/Navbar.jsx`

---

# Fixes Applied

## Fix 1 — AuthProvider Wiring

### Changes

Wrapped entire application with:

```jsx
<AuthProvider>
  <BrowserRouter>
    <App />
  </BrowserRouter>
</AuthProvider>
```

### Result

All route components and UI elements now share the same auth state.

---

## Fix 2 — localStorage Persistence

### Changes

Implemented:

* user state
* token state
* login()
* logout()
* useEffect restoration

Added:

```jsx
localStorage.setItem(...)
localStorage.removeItem(...)
```

Added startup restoration:

```jsx
useEffect(() => {
  ...
}, [])
```

### Result

Authentication persists across page refreshes.

---

## Fix 3 — ProtectedRoute Component

### Changes

Created:

`src/components/ProtectedRoute.jsx`

Implementation:

```jsx
if (!isAuthenticated) {
  return <Navigate to="/login" replace />
}
```

### Result

Unauthenticated users cannot access protected pages.

---

## Fix 4 — Navbar Authentication Awareness

### Changes

Navbar now consumes:

```jsx
const { user, logout, isAuthenticated } = useAuth()
```

Conditional rendering added.

### Result

Navbar updates instantly when login/logout occurs.

---

# Verification Checklist

| Scenario                        | Result |
| ------------------------------- | ------ |
| Access /dashboard without login | PASS   |
| Access /settings without login  | PASS   |
| Access /profile without login   | PASS   |
| Login succeeds                  | PASS   |
| Refresh while logged in         | PASS   |
| Logout succeeds                 | PASS   |
| Navbar updates after login      | PASS   |
| Navbar updates after logout     | PASS   |
| Direct URL access after logout  | PASS   |

---

# Screenshots

## 01-unauth-redirect.png

Unauthenticated user redirected to `/login`.

## 02-login-success.png

Dashboard visible after successful login.

## 03-refresh-persistence.png

User remains authenticated after refresh.

## 04-logout-success.png

Logout redirects user to login page.

## 05-post-logout-protection.png

Direct dashboard access redirects to login again.

---

# Conclusion

All four authentication defects were fixed:

1. AuthProvider wiring
2. Token persistence
3. Route protection
4. Navbar synchronization

Authentication flow now behaves correctly across login, refresh, logout, and direct URL navigation.
