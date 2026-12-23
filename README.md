# Image-Bg-Proj — Full-Stack AI Image Background Remover

Full-stack web application built with the **MERN** stack that removes image backgrounds using the **ClipDrop Remove-Background API**, featuring JWT-based user endpoints, Multer file uploads, and an interactive before/after comparison slider UI.

## Key Features

- **AI Background Removal (`POST /api/images/...`)** — Uploads images via `multer` and calls ClipDrop (`https://clipdrop-api.co/remove-background/v1`) using `REMOVE_BG_API_KEY`, returning base64-encoded image results.
- **User Auth API (`/register`, `/login`)** — Express router wired with `bcryptjs` password hashing and `jsonwebtoken` authentication backed by MongoDB/Mongoose.
- **Interactive React UI (`Bg-Frontend`)** — Built with React 19, Vite, and Tailwind CSS, including a before/after slider (`BigSlide.jsx`), upload flow (`Upload.jsx`), and toast feedback (`react-toastify`).
- **Single-Server Production Serving** — Express serves the built `Bg-Frontend/dist` bundle when `NODE_ENV=production`.

## Tech Stack

- **Frontend (`Bg-Frontend`):** React 19, Vite 7, Tailwind CSS 3, React Router 7, Axios, React Icons, React Toastify
- **Backend (`Bg-Backend`):** Node.js, Express 4, MongoDB, Mongoose 8, Multer 2, JWT, bcryptjs, Form-Data, dotenv

## Repository Structure

```text
Image-Bg-Proj/
├── Bg-Backend/
│   ├── package.json
│   └── src/
│       ├── config/db.js
│       ├── controllers/
│       │   ├── imageController.js   # ClipDrop API integration
│       │   └── userController.js
│       ├── middleware/
│       │   ├── auth.js
│       │   └── multer.js
│       ├── models/UserModel.js
│       ├── routes/
│       │   ├── imageRoute.js
│       │   └── userRoute.js
│       └── server.js
└── Bg-Frontend/
    ├── package.json
    ├── index.html
    └── src/
        ├── App.jsx
        ├── assets/
        └── components/              # Navbar, Header, Steps, BigSlide, Upload, Testimonial, Footer
```

## Running Locally

### 1. Backend (`Bg-Backend`)
```bash
cd Bg-Backend
npm install
```
Create a `.env` file inside `Bg-Backend/` with your MongoDB URI, JWT secret, `REMOVE_BG_API_KEY` (ClipDrop API key), and optional `PORT` (defaults to `4000`), then run:
```bash
npm start
```

### 2. Frontend (`Bg-Frontend`)
```bash
cd Bg-Frontend
npm install
npm run dev
```