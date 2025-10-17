# 🧮 Dev Days Calculator

A simple web app to help calculate total **Dev Days** per sprint for your development team.  
Built with **React + TypeScript + SCSS**, deployed via **Heroku**.

🔗 **Live App:** [https://dev-days-calculator-b471c49eb83a.herokuapp.com/](https://dev-days-calculator-b471c49eb83a.herokuapp.com/)

---

### ✨ Purpose
During sprint planning, understanding how developer hours translate into total dev days can be confusing — especially when the setup involves custom working days and capacity assumptions.

---

### 📊 How It Works

This calculator helps estimate the number of **Dev Days** available in a sprint based on:

- The total working days in the sprint  
- The dev days allocated per developer  
- The actual working days for each team member  

---

### 🧠 Logic Explanation

- A full 2‑week sprint is assumed to have **10 working days**  
- Each developer is expected to spend around **7 dev days** coding during that time (after excluding meetings or planning)
- The ratio of working to dev days defines how much actual development time is available
- Each developer’s contribution is calculated individually, then summed up for the team total

![App_Screenshot](./src/assets/app_screen.png)
---

### 🧱 Tech Stack

- **React**
- **TypeScript**
- **SCSS Modules**
- **Vite**
- **Heroku** for deployment

---

### 🛠 Setup

To run the app locally:

```bash
git clone https://github.com/your-username/dev-days-calculator.git
cd dev-days-calculator
npm install
npm run dev
