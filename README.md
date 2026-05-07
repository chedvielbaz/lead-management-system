## Lead Management System

This project is a **Lead Management System** built as a single-page experience on top of **Next.js**.  
It demonstrates how to fetch lead data from a public API, present it in a modern, responsive UI, and manage leads with client-side state and validation.

### Technologies Used

- **Next.js** – Application framework and routing.
- **React** – UI and state management.
- **Tailwind CSS** – Styling and layout.
- **Zod / Custom Validation Logic** – Input validation for the manual lead form.
- **Lucide Icons & Radix UI Components** – Dialogs, buttons, and general UI elements.

### Features

- **Lead Management Table**
  - Fetches **10 users** from the public JSONPlaceholder API (`/users`).
  - Maps `name`, `email`, and `phone` into a clean `Lead` model.
  - Displays the data in a responsive, Tailwind-styled table.

- **Archive Logic**
  - Each row has an **Archive** button.
  - Clicking **Archive** removes the lead from local React state immediately.
  - No page refresh is required; the table updates in real time.

- **Manual Lead Creation with Validation**
  - “Add Manual Lead” button opens a modal dialog with a form.
  - Validation rules:
    - **Email** must be a valid email format.
    - **Phone** must contain **digits only** (no spaces or symbols).
  - On successful submit:
    - The modal closes.
    - A clean JSON payload is logged to the console, ready for sending to a **Webhook** (e.g. Make, Monday):
      - `name`, `email`, `phone`, `timestamp`.
    - A success toast is shown to the user.

- **Multi-language & RTL Support**
  - Language toggle for **English (EN)** and **Hebrew (HE)** in the header.
  - When Hebrew is selected:
    - The main container uses `dir="rtl"` and `lang="he"`.
    - All UI strings (titles, table headers, buttons, error messages) switch to Hebrew.
  - English uses `dir="ltr"` and `lang="en"`.

### How to Run the Project

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the app in your browser:

   ```text
   http://localhost:3000
   ```

---

### סיכום קצר בעברית

זהו דף **ניהול לידים** שבנוי עם Next.js ו‑Tailwind, כולל תמיכה מלאה **בעברית/אנגלית** ו‑**כיוון RTL** בעברית.  
המערכת מושכת לידים מ‑JSONPlaceholder, מציגה אותם בטבלה, מאפשרת **ארכוב לידים** בצד לקוח בלבד, וכוללת טופס "הוספת ליד ידני" עם **ולידציה על אימייל וטלפון** והדפסה של אובייקט JSON מוכן ל‑Webhook ל‑Console.

