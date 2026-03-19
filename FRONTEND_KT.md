# Frontend Implementation Plan: Pet Adoption API Integration

This document outlines the UI components and API integration strategies for the Pet Adoption application using **React + Axios**.

---

## 1. Project Setup
- **Framework:** React (Vite recommended)
- **HTTP Client:** Axios
- **Routing:** React Router DOM
- **State Management:** Context API or Redux (to manage Auth Token and Role)

---

## 2. API Configuration (`axiosInstance.js`)
Create a central instance to manage the base URL and consistently attach the authentication token.

```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000/api', // Modify port if needed
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.token = token; // Must match backend auth middleware
  }
  return req;
});

export default API;
```

---

## 3. UI Components & Pages

### A. Authentication (`/login`, `/register`)
- **Login Component:** Email/Password form.
- **Register Component:** Name, Email, Password, and **Role** (user/admin).
- **Actions:** Call `POST /auth/login` and `POST /auth/register`. Save the returned `token` and `user.role` to `localStorage`.

### B. Public Pet Browsing (`/`, `/pets`)
- **Search Bar:** Real-time or button-triggered search (Name or Breed).
- **Filters:** Dropdowns for Species and Breed. Min/Max age inputs.
- **Pagination:** "Previous" and "Next" buttons. Use metadata like `totalPages` from backend.
- **API Call:** `GET /pets?search=...&species=...&page=...`

### C. Pet Details (`/pets/:id`)
- **UI:** Show large pet image, description, age, and breed.
- **Logic:** 
  - If NOT logged in: Show "Login to Apply" button.
  - If logged in as USER: Show "Apply for Adoption" button.
- **API Call:** `GET /pets/:id` and `POST /adoptions`.

### D. User Dashboard (`/dashboard`)
- **My Applications:** A list or table showing:
  - Pet Name
  - Application Date
  - Current Status: **Pending (Yellow)**, **Approved (Green)**, **Rejected (Red)**.
- **API Call:** `GET /adoptions/my`.

### E. Admin Dashboard (`/admin`)
- **Manage Pets:** 
  - Table showing all pets with **Edit** and **Delete** buttons.
  - "Add Pet" form (Pop-up or Page).
- **Manage Applications:**
  - Table showing all applications from all users.
  - **Action Buttons:** "Approve" (turns green) and "Reject" (turns red).
- **API Calls:** 
  - `GET /pets`, `POST /pets`, `PUT /pets/:id`, `DELETE /pets/:id`
  - `GET /adoptions`, `PUT /adoptions/:id`

---

## 4. Automation Logic (Reminder)
- **Automatic Status Update:** When an Admin clicks "Approve" on an application, the backend automatically sets the Pet status to `adopted` and rejects other pending applications for that same pet. 
- **UI Tip:** Ensure you re-fetch the lists after an approval to show the latest status updates.

---

## 5. Protected Routes
Implement a wrapper to restrict access:
- `/dashboard` → Only for users with any token.
- `/admin` → Only for users with `role: 'admin'`.

```javascript
// Example Protected Route
const AdminRoute = ({ children }) => {
  const role = localStorage.getItem('role');
  return role === 'admin' ? children : <Navigate to="/login" />;
};
```
