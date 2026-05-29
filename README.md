<div align="center">
  <img src="https://img.shields.io/badge/STATUS-ACTIVE-success?style=for-the-badge&color=2563eb" alt="Status Active" />
  
  <br />
  <br />
  
  <h1>🛡️ TECHNICAL TREASURE HUNT</h1>
  <p><b>A highly secure, command-line based puzzle challenge for CSE students.</b></p>
</div>

<br />

## 🌐 Overview
**Technical Treasure Hunt** is a premium, frontend-only event dashboard designed for a specialized technical puzzle challenge. Teams of students must execute command-line tasks (like `ipconfig`, `ping`, and `tracert`), locate clues hidden in physical envelopes across the department, and submit their decrypted keys into this terminal to advance.

This application is engineered for **competition integrity**—featuring a strict anti-cheat system, automated penalty lockouts, and persistent state management to prevent bypasses.

---

## ✨ Core Features

### 🔒 1. Intelligent Anti-Cheat System
* **Window Focus Tracking:** Actively monitors `blur` and `visibilitychange` events. If a team attempts to use `Alt+Tab`, the Windows key, or clicks outside the browser, a warning is immediately logged.
* **Shortcut Interception:** Disables Developer Tools (`F12`, `Ctrl+Shift+I`) and completely blocks copy/pasting (`Ctrl+C`, `Ctrl+V`, right-click).
* **Text Selection Disabled:** Prevents scraping or selecting UI elements via CSS `user-select: none`.
* **Automatic Fullscreen:** Forces the browser back into full-screen mode after any penalty acknowledgment to keep students restricted.

### ⏱️ 2. Smart Penalty Cooldowns
* **Forgiving First Guess:** The first incorrect guess on any puzzle only yields a subtle red UI shake.
* **10-Second Lockout:** A second incorrect guess instantly blurs the active terminal and initiates a hard 10-second cooldown timer to prevent brute-force guessing.

### 💾 3. Bulletproof State Persistence
* The entire application state (Current Stage, Number of Warnings, Lockout Status) is synced directly to `localStorage`.
* **Refresh Proof:** If a student refreshes the browser to try and escape a cooldown or warning, the application immediately restores their penalized state.

### 🎨 4. Premium Aesthetic & Micro-interactions
* Designed with a professional dark "glassmorphism" UI.
* Built using **Framer Motion** for silky-smooth transitions, cinematic unlock sequences, and a specialized `canvas-confetti` finale.
* Features flexible, case-insensitive string validation to accept variations (e.g., `batch file` vs `batchfile`).

---

## 🛠️ Tech Stack
* **Framework:** React 18 (Bootstrapped with Vite)
* **Styling:** Tailwind CSS
* **Animations:** Framer Motion
* **Icons:** Lucide React
* **Effects:** Canvas Confetti

---

## 🔐 Admin Commands

If a team exceeds **3 warnings**, their terminal is permanently locked out. 
To unlock the terminal and reset their warnings, an admin must type the secret bypass code into the locked terminal:

**Bypass Key:** `admin_unlock`

---

## 🚀 Local Development

To run this dashboard on your local machine:

```bash
# Clone the repository
git clone https://github.com/RGS06/technical_treasure_hunt.git

# Navigate into the directory
cd technical_treasure_hunt

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

## 🌍 Deployment

This project requires **Zero Backend Config** and is optimized for [Vercel](https://vercel.com).
1. Import the repository into Vercel.
2. Select **Vite** as the framework preset.
3. Deploy instantly.

---
<div align="center">
  <i>Developed for the Department of Computer Science & Engineering</i>
</div>
