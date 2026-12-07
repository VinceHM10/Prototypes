# 🚀 JavaScript Prototypes Practice

## JSA#2

A JavaScript practice script exploring prototypes and inheritance, including how objects inherit properties and methods from other objects.

This project is part of my study and preparation workflow for the **JavaScript Certified Associate (JSA)** certification.

## 📌 Core Learning Objectives

- Understand prototype-based inheritance in JavaScript.
- Inspect an object's own properties with `Object.getOwnPropertyNames()`.
- See how property lookup follows the prototype chain.
- Understand how assigning to an inherited property creates or updates an own property on the child object.
- Inspect and set prototypes with `Object.getPrototypeOf()` and `Object.setPrototypeOf()`.
- Create objects from a prototype with `Object.create()`.
- Use constructor functions and their `prototype` property to share methods across instances.
- Explore the effect of adding methods to a prototype after instances have been created.
- Observe built-in prototype behavior and primitive string autoboxing.

## 🛠️ Tech Stack & Environment

- **Runtime:** Node.js v20+ (or compatible LTS version)
- **Development environment:** macOS (MAC PRO M5 MAX)/ Visual Studio Code
- **Language:** JavaScript

---

## 🏃‍♂️ How to Run Locally

### 1. Clone the repository

```bash
git clone <VinceHM10>
cd <Prototypes>
```

### 2. Execute the practice script

Run the script using the Node.js runtime environment directly from your terminal:

````bash
node prototypes.js  ```
````  

## Notes

The script demonstrates `__proto__` for learning purposes, but it is deprecated and should not be used in production code. Prefer `Object.create()` or `Object.setPrototypeOf()` when working with prototypes directly.
