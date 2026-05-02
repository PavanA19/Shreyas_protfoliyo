# SHREYAS | Premium Modelling Portfolio

A high-end, cinematic modeling portfolio built for **Shreyas S B**. Designed with a focus on luxury fashion aesthetics, featuring a dark minimalist theme, silver gradients, and glassmorphism.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation
1. Navigate to the project folder:
   ```bash
   cd C:\Users\Pavan\Downloads\p
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
src/
├── assets/           # Portfolio images and assets
├── components/       # Reusable UI components (Navbar, Footer, Cards)
├── data/             # CENTRALIZED PROFILE DATA (profile.js)
├── pages/            # Home, Achievements, and Contact pages
├── styles/           # Custom animations and CSS tokens
├── App.jsx           # Main routing and layout
└── index.css         # Typography and global styling
```

## 🛠 Customization

### Replace Portrait Image
1. Go to `src/assets/`.
2. Replace `portrait.png` with your professional high-resolution headshot.
3. Keep the same filename or update the path in `src/pages/Home.jsx`.

### Edit Profile Details
All personal details, physical attributes, and categories are centralized for easy maintenance:
- **File**: `src/data/profile.js`
- Simply update the values in the `profileData` object to reflect new experiences or measurements.

### Theme & Colors
The design system is managed via Tailwind CSS and `index.css`:
- **Colors**: Defined in `tailwind.config.js`.
- **Fonts**: Pre-loaded in `index.css` (Playfair Display & Inter).

## ✨ Features
- **Cinematic Design**: Custom silver glow and reflective highlights.
- **Glassmorphism**: Floating info cards around the hero portrait.
- **Responsive**: Fully optimized for Desktop, Tablet, and Mobile.
- **Animations**: Subtle, smooth entrance and hover effects using Framer Motion.
- **Premium UI**: Darkest blacks and subtle greys for an editorial feel.

---
*Created with focus on visual excellence and production-ready code.*
