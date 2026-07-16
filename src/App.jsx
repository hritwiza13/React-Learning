// 🏆 Challenge 1: The Missing Export Bug (Fix the Broken Bio)

// Aapke documentation text ke aakhri hisse me ek broken Bio component tha. Is HTML code ko sahi JSX me convert kijiye aur iska error fix kijiye. Remember the rules: single root wrapper, closed tags, aur className.

// Task: Apne App.jsx me is pure code ko hata kar niche diye gaye code ko sahi kijiye takibrowser me render hone lage:
// JavaScript

// 🔴 Is code me 4 badi galtiyan (JSX syntax aur export bugs) hain. Ise sahi kijiye!
// function Bio() {
//   return (
//     <div class="intro">
//       <h1>Welcome to FreshShelf Kitchen!</h1>
//     </div>
//     <p class="summary">
//       Managing milk, eggs, and bread made easy.
//       <br><br>
//       <b>Track your <i>expiry dates</b></i> efficiently!
//     </p>
//   );
// }

// 🏆 Challenge 2: Component Nesting & Reusability (The Grocery Item Card)

// Humne padha ki components reusable building blocks hote hain. Hame ek <GroceryItem /> component banana hai aur use ek list me 3 baar call karna hai.

// Task: Niche diye gaye structure ke hisab se components ko setup kijiye:

//     Ek custom component banayein jiska naam ho GroceryItem. Yeh ek simple milk card ka HTML (div, h3, p) return karega.

// Apne main App component ke andar ek <section> tag lagayein aur usme 3 alag-alag baar <GroceryItem /> ko render kijiye.
 import React from 'react';
import { useState } from 'react'
import Header from './Header';

// 1. Bio bilkul azaad (Top-Level) bahar rahega
function Bio() { 
  return (
    <div>
      <div className="intro">
        <h1>Welcome to FreshShelf Kitchen!</h1>
      </div>
      <p className="summary">
        Managing milk, eggs, and bread made easy.
        <br />
        <b>Track your <i>expiry dates</i></b> efficiently!
      </p>
    </div>
  );
}
function GroceryItem() {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '10px' }}>
      <h3>🥛 Milk</h3>
      <p>Expiry: In 2 days</p>
    </div>
  );
}

// 2. MyApp bhi bahar azaad rahega aur sirf Bio ko call karega
export default function MyApp() {
  return (
    <> 
      <Header /> {/* 👈 Bas ye ek line yahan add karni hai */}
      <Bio /> 
      <GroceryItem />
      <GroceryItem />
      <GroceryItem />
    </> 
  );

}


