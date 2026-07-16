# 🚀 My React Learning Journey

Welcome! Is repository me main React.js ko bilkul scratch (zero) se seekh rahi hoon. Har ek folder aur file meri learning progress, coding practice, aur mistakes se seekhi hui cheezon ko darshati hai.

Aap niche meri step-by-step progress aur concepts dekh sakte hain jo maine abhi tak seekhe aur master kiye hain.

---

## 📈 Learning Milestones (Jo Concepts Maine Seekhe)

### 🟢 Phase 1: React Basics & JSX Rules
* **Custom Components:** Pehli baar seekha ki kaise functions hi React ke reusable blocks hote hain (e.g., `<Bio />`, `<GroceryItem />`).
* **JSX vs HTML Rules:** * Class ki jagah `className` ka use karna.
  * Saare tags ko properly close karna (jaise self-closing `<br />`).
  * **Fragments (`<> ... </>`):** Samjha ki adjacent elements ko group karne ke liye ek single parent wrapper kyun zaroori hai.
* **Component Nesting Mistake:** Pehle maine ek component ke andar dusra component declare kiya tha, fir seekha ki components ko hamesha **Top-Level (azaad)** declare karna chahiye taaki bugs na aayein.

### 🟢 Phase 2: File Splitting (Import & Export)
* Seekha ki bade projects me code ko saaf rakhne ke liye components ko alag files (jaise `Header.jsx`) me kaise toda jata hai.
* `export default` aur `import Header from './Header'` ke beech ka relation clear kiya.

---

## 🛠️ My Local Setup (I am using this to practice)
* **Bundler:** Vite (for fast HMR - Hot Module Replacement)
* **Package Manager:** npm
* **Environment:** VS Code + Chrome DevTools

---

## 💡 What's Next?
* [ ] **Props (Properties):** Component me data dynamically pass karna seekhna hai.
* [ ] **State (useState):** Variables ke badalne par UI ko automatically update karna seekhna hai.
