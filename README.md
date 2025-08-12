# Potter SPA 🪄

A single-page application (SPA) built with **React** and **React Bootstrap** that consumes the [Potter API by fedeperin](https://potterapi-fedeperin.vercel.app/) to display data about **Harry Potter** characters, houses, books, and spells.

---

## ✨ Features
- **Character List & Details** – View all characters and see detailed information for each.
- **House List & Details** – Explore Hogwarts houses and their members.
- **Books & Spells** – Browse through Harry Potter books and spells.
- **Responsive Design** – Works across desktop, tablet, and mobile devices.

---

## 📦 Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

---

## 🚀 Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/mariamBoules/potter-spa.git
   cd potter-spa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   yarn start
   ```

4. Open your browser and go to:
   ```
   http://localhost:3000
   ```

---

## 🌐 API
All data is fetched from the [Potter API by fedeperin](https://potterapi-fedeperin.vercel.app/).  
Example endpoints:
- `/en/characters`
- `/en/houses`
- `/en/books`
- `/en/spells`

---

## 🛠 Important Implementation Decisions

### 1. **Context API for Global State**
I used **React Context** to store:
- Characters, Houses, Books, Spells
- Loading and Error states

This allows all components to access the same data without prop drilling.

### 2. **Single API Fetch on Mount**
All required data is fetched **once** on app load using `Promise.all()` to minimize API calls and improve performance.

### 3. **Responsive & Clickable UI**
- Used **React Bootstrap** components (`Card`, `Container`, `Row`, `Col`) for layout and styling.
- Styled clickable elements (like house names) to indicate interactivity.

---

## 📂 Project Structure
```
src/
 ├── Context/
 │   └── DataContext.js       # Global state and API calls
 ├── Components/
 │   └── ...                  # UI Components
 ├── Pages/
 │   ├── SingleCharacterPage.js
 │   ├── HousesPage.js
 │   └── ...
 ├── App.js
 └── index.js
```

---


## 👩‍💻 Author
**Mariam Boules**  
📌 [GitHub](https://github.com/mariamBoules)
