# PrimeCreds Healthcare Administration Website

This is the complete codebase for **PrimeCreds**, a modern, professional, and trustworthy portfolio/business website for U.S. healthcare credentialing and revenue cycle management (RCM) services.

## Technology Stack
- **Frontend**: Angular 17 (Standalone Components, Google Fonts, FontAwesome, Vanilla CSS Design System)
- **Backend**: Node.js & Express (Lightweight server handling form submissions)
- **Database**: Local JSON File Database (`backend/submissions.json`)

---

## Getting Started

Since your system does not currently have Node.js/NPM configured, follow these simple steps to run the project locally.

### Step 1: Install Node.js (which includes NPM)
1. Download the installer for Windows from the official website:
   - [Node.js Official Downloads](https://nodejs.org/en/download/) (Select **Windows Installer (.msi)** - Recommended Version: LTS)
2. Run the installer and click through the default options.
3. Open a new PowerShell or Command Prompt window and verify the installation:
   ```bash
   node --version
   npm --version
   ```

---

### Step 2: Start the Backend API Server
The backend Express server handles contact form submissions, validates data, and saves inquiries to a local JSON file.

1. Open a terminal and navigate to the `backend` folder:
   ```powershell
   cd C:\Users\kamal\.gemini\antigravity\scratch\primecreds-web\backend
   ```
2. Install the backend dependencies:
   ```powershell
   npm install
   ```
3. Start the server:
   ```powershell
   npm start
   ```
   *The backend will boot up on **http://localhost:5000**.*

---

### Step 3: Start the Angular Frontend Dev Server
The frontend provides a fully responsive website with high-quality healthcare aesthetics.

1. Open a **second** terminal window and navigate to the `frontend` folder:
   ```powershell
   cd C:\Users\kamal\.gemini\antigravity\scratch\primecreds-web\frontend
   ```
2. Install the frontend dependencies:
   ```powershell
   npm install
   ```
3. Start the Angular development server:
   ```powershell
   npm start
   ```
   *The frontend will launch and compile on **http://localhost:4200**.*

---

## Verifying & Testing Submissions

1. Open your browser and navigate to: **[http://localhost:4200](http://localhost:4200)**.
2. Browse through the pages:
   - **Home**: Banner, highlights, why choose us, timeline process, client testimonials.
   - **Services**: Switch between tabs to see credentialing, billing, authorizations, and collections.
   - **About Us**: Values, story, and details of HIPAA commitment.
   - **Industries**: Specialties grid and national payer coverage details.
   - **FAQ**: Click to expand questions.
   - **Contact**: Access the secure form.
3. Submit a message using the Contact Form.
4. Open the file `backend/submissions.json` in your editor. You will see your submitted name, practice, email, phone, service needed, and message logged in JSON format with a unique ID and timestamp!
