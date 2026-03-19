# Pet Adoption Platform - Frontend

Built with React, Vite, and Styled with CSS.

## 🚀 Features

- **Pet Browsing**: Search and filter by species, breed, and age.
- **Adoption Applications**: Secure user application forms.
- **Admin Dashboard**: Manage pets (Add/Edit/Delete) and review adoption requests.
- **Glassmorphism Design**: Modern, glass-inspired visual styling.
- **Authentication**: Role-based access (Visitor, User, Admin).

## 📁 Key Directories

- `src/api`: Axios instance configured for cross-origin requests and token handling.
- `src/components`: Reusable UI components like `PetCard`, `PetModal`, and `Navbar`.
- `src/pages`: Main application views including `AdminDashboard`, `Pets`, and `Dashboard`.

## 🛠️ Tech Stack

- **React**: Modern component-based architecture.
- **Vite**: Ultra-fast build tool for development.
- **React Router**: Client-side routing.
- **Axios**: HTTP client for API requests.
- **React Icons**: Beautiful collection of open-source ions.

## 📦 How to Run

1.  **Clone the Repo**: 
    ```bash
    git clone [your-repo-url]
    cd Mongolearn/frontend
    ```
2.  **Install Dependencies**: 
    ```bash
    npm install
    ```
3.  **Setup Environment Variables**:
    *   Initialize `.env` from `.env.example`:
    ```bash
    cp .env.example .env
    ```
    *   Update `VITE_API_BASE_URL` with your backend server URL (default: `http://localhost:3000/api`).
4.  **Launch the App**: 
    ```bash
    npm run dev
    ```

## 🔐 Environment Variables

Ensure you define `VITE_API_BASE_URL` in your `.env` file for API connectivity.

## 📄 License

MIT
