# 🖥️ Lab Experiment 3 — DOM Manipulation using JavaScript
### Subject: Web Engineering & Browser Languages (WEBL)
### Aim: Perform DOM Manipulation tasks on a Portfolio web page using JavaScript.

---

## 📁 Project Structure

```
WEBL Practical/
│
├── index.html      → Portfolio page with DOM manipulation features
├── style.css       → External CSS stylesheet
└── README.md       → This file
```

---

## ▶️ How to Run

1. Open the project folder on your computer
2. **Double-click** `index.html`
3. It will open in your default browser (Chrome / Edge / Firefox)
4. Use the buttons on the page to:
   - **Change Paragraph Text** — click to update a paragraph dynamically
   - **Add Item** — adds a new item to the list
   - **Remove Last Item** — removes the last item from the list
   - **Change Background Color** — use color buttons to change the page background

> No server or installation required. Pure HTML + CSS + JavaScript.

---

---

# 📚 TERMINOLOGY & DEFINITIONS

---

## 🌳 DOM Terminology

### DOM (Document Object Model)
The DOM is a **programming interface** provided by the browser for HTML and XML documents.
It represents the entire web page as a **tree structure**, where every HTML tag becomes a
"node" (an object) that JavaScript can read and modify.

```
Document
 └── <html>
      ├── <head>
      │    └── <title>
      └── <body>
           ├── <header>
           ├── <main>
           │    ├── <p id="myPara">
           │    └── <ul id="myList">
           └── <footer>
```

> Key point: The DOM is **not** the HTML file. It is the browser's live, in-memory
> representation of the page. Changes to the DOM update the page instantly — without
> reloading.

---

### Node
Every single item in the DOM tree is called a **node**. There are different types:

| Node Type | Example |
|---|---|
| **Element Node** | `<p>`, `<div>`, `<h1>` |
| **Text Node** | The text "Hello" inside `<p>Hello</p>` |
| **Attribute Node** | `id="myPara"`, `class="card"` |
| **Document Node** | The root — `document` itself |

---

### `document` Object
The `document` object is the **entry point** to the entire DOM. Every DOM method starts from here:
```javascript
document.getElementById(...)
document.querySelector(...)
document.createElement(...)
```

---

### `document.getElementById()`
Finds and returns the **single HTML element** that has the specified `id`.
```javascript
let para = document.getElementById("myPara");
```
- Fast and reliable since `id` must be unique on a page.
- Returns `null` if no element with that `id` is found.

---

### `document.querySelector()`
Returns the **first element** that matches a given CSS selector.
```javascript
let heading = document.querySelector("h1");
let card    = document.querySelector(".card");
let para    = document.querySelector("#myPara");
```
More flexible than `getElementById` — can target by tag, class, or id.

---

### `document.querySelectorAll()`
Returns a **NodeList** (like an array) of **all elements** matching a CSS selector.
```javascript
let allCards = document.querySelectorAll(".card");
```

---

### `innerHTML` vs `innerText` vs `textContent`

| Property | What it does |
|---|---|
| `innerHTML` | Gets/sets the **HTML content** inside an element (parses HTML tags) |
| `innerText` | Gets/sets only the **visible text** (respects CSS, ignores hidden text) |
| `textContent` | Gets/sets the **raw text** of an element (ignores CSS, includes hidden text) |

```javascript
document.getElementById("para").innerHTML    = "<b>Bold text</b>"; // renders bold
document.getElementById("para").innerText    = "Plain text";
document.getElementById("para").textContent  = "Plain text";
```

---

### `createElement()` and `appendChild()`
Used to **create new HTML elements** and **add them** to the page dynamically.
```javascript
// 1. Create a new <li> element
let newItem = document.createElement("li");

// 2. Put text inside it
newItem.innerText = "New List Item";

// 3. Add it to an existing <ul>
document.getElementById("myList").appendChild(newItem);
```
- `createElement(tag)` — creates an element but does NOT add it to the page yet.
- `appendChild(node)` — attaches the element as the **last child** of the parent.

---

### `removeChild()` and `lastChild` / `lastElementChild`
Used to **remove elements** from the DOM.
```javascript
let list     = document.getElementById("myList");
let lastItem = list.lastElementChild;  // gets the last <li>

if (lastItem) {
    list.removeChild(lastItem);        // removes it from the DOM
}
```
- `lastChild` — gets the last node (can be a text/whitespace node).
- `lastElementChild` — gets the last **element** node (safer to use).

---

### `style` Property
Used to **change CSS styles** of an element directly via JavaScript.
```javascript
document.body.style.backgroundColor = "#b5c7e0";
document.getElementById("para").style.color = "red";
document.getElementById("para").style.fontSize = "20px";
```
Note: CSS property names are written in **camelCase** in JavaScript
(e.g., `background-color` → `backgroundColor`, `font-size` → `fontSize`).

---

### `classList`
An interface to **add, remove, or toggle CSS classes** on an element — the cleaner alternative
to manipulating `style` directly.
```javascript
element.classList.add("active");       // adds class
element.classList.remove("active");    // removes class
element.classList.toggle("active");    // adds if absent, removes if present
element.classList.contains("active");  // returns true/false
```

---

### Event & `addEventListener()`
An **event** is an action that happens in the browser (click, keypress, hover, etc.).
`addEventListener()` is the professional way to attach a function to an event:
```javascript
document.getElementById("myBtn").addEventListener("click", function() {
    // code to run when button is clicked
});
```
Benefits over inline `onclick=""`:
- Keeps JavaScript out of HTML.
- Multiple listeners can be added to the same element.
- Easier to remove listeners later.

---

### Reflow & Repaint (Why DOM manipulation is expensive)
- **Reflow** — the browser **recalculates layout** (position, size) whenever the DOM changes.
- **Repaint** — the browser **redraws pixels** on screen after a reflow.

Every DOM change can trigger these, which is why frequent direct DOM manipulation
in performance-heavy apps slows things down.

**Best practice:** Minimize DOM changes — batch updates, use `DocumentFragment`, or
modify elements while they're detached from the DOM.

---

### `DocumentFragment`
A lightweight, off-screen DOM container. You can build multiple elements inside it first,
then attach it all at once — causing only **one reflow** instead of many.
```javascript
let fragment = document.createDocumentFragment();
for (let i = 0; i < 5; i++) {
    let li = document.createElement("li");
    li.innerText = "Item " + i;
    fragment.appendChild(li);
}
document.getElementById("myList").appendChild(fragment); // single reflow
```

---

---

# ❓ VIVA QUESTIONS & ANSWERS

---

## Section 1 — DOM Basics

**Q1. What is the DOM? Why is it important?**
> DOM stands for **Document Object Model**. It is the browser's in-memory tree representation
> of the HTML page. It is important because it allows JavaScript to dynamically **read, update,
> add, or remove** elements on a page without refreshing it, making web pages interactive.

---

**Q2. Is the DOM the same as the HTML source code?**
> No. The HTML file is static text on disk. The DOM is the **live, parsed version** of that HTML
> held in the browser's memory. When JavaScript changes the DOM, the page updates instantly —
> but the original HTML file on disk remains unchanged.

---

**Q3. What does `document.getElementById()` do?**
> It searches the DOM for an element with the given `id` and **returns that element as a JavaScript
> object**. You can then use that object to read or change the element's content, style, and attributes.
> Example:
```javascript
let para = document.getElementById("myPara");
para.innerText = "Changed!";
```

---

**Q4. What is the difference between `innerHTML` and `innerText`?**
> - `innerHTML` sets/gets content **including HTML tags** (it parses and renders them).
> - `innerText` sets/gets only the **visible plain text** (ignores HTML tags).
> Example: Setting `innerHTML = "<b>Hello</b>"` makes the word bold. Setting
> `innerText = "<b>Hello</b>"` shows the actual characters `<b>Hello</b>` as plain text.

---

**Q5. What is the difference between `document.getElementById()` and `document.querySelector()`?**
> - `getElementById` targets by **id only** and is slightly faster.
> - `querySelector` accepts any **CSS selector** (tag, class, id, attribute) and is more flexible.

---

## Section 2 — DOM Manipulation

**Q6. How do you create a new element and add it to the page?**
> Use `document.createElement()` to create it, then `appendChild()` or `append()` to attach it:
```javascript
let li = document.createElement("li");
li.innerText = "New item";
document.getElementById("myList").appendChild(li);
```

---

**Q7. How do you remove the last item from a list?**
> Get the list element, find its `lastElementChild`, and call `removeChild()`:
```javascript
let list = document.getElementById("myList");
if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);
}
```

---

**Q8. How do you change the background color of the page using JavaScript?**
> By changing `document.body.style.backgroundColor`:
```javascript
document.body.style.backgroundColor = "#f4b8c1";
```

---

**Q9. What is `classList`? Give one example.**
> `classList` is a property that allows you to add, remove, and toggle CSS classes on an element.
```javascript
document.getElementById("box").classList.add("highlight");
```
> This adds the CSS class `highlight` to the element.

---

**Q10. What is `addEventListener()`? Why is it preferred over `onclick=""`?**
> `addEventListener()` attaches an event handler to an element from JavaScript, keeping the HTML
> clean. It is preferred because:
> - It keeps HTML and JS **separated**.
> - You can attach **multiple listeners** to the same event.
> - It is easier to manage and remove later.

---

## Section 3 — Performance & Best Practices

**Q11. Why should we avoid frequent direct DOM manipulation?**
> Because every change to the DOM can trigger a **reflow** (layout recalculation) and a
> **repaint** (screen redraw). These are expensive operations. Frequent DOM updates slow down
> the browser, especially on complex pages.

---

**Q12. What is a good practice to reduce DOM access?**
> **Cache the DOM element in a variable** instead of querying it repeatedly:
```javascript
// Bad (queries DOM 3 times)
document.getElementById("myList").style.color = "red";
document.getElementById("myList").style.fontSize = "16px";
document.getElementById("myList").style.margin = "10px";

// Good (queries DOM once)
let list = document.getElementById("myList");
list.style.color = "red";
list.style.fontSize = "16px";
list.style.margin = "10px";
```

---

**Q13. What is a `DocumentFragment`? When is it useful?**
> A `DocumentFragment` is an invisible, off-screen DOM container. You can add multiple elements
> to it first, then insert the whole fragment into the real DOM in **one operation** — causing only
> one reflow instead of one per element. Useful when adding many items to a list at once.

---

**Q14. What is the difference between `lastChild` and `lastElementChild`?**
> - `lastChild` returns the last **node** — which may be a text node (whitespace) and not an element.
> - `lastElementChild` returns the last **HTML element** — which is almost always what you want.

---

**Q15. What will happen if you call `document.getElementById("xyz")` but no element with that id exists?**
> It returns `null`. If you then try to access a property on it (like `.innerText`), JavaScript will throw
> a `TypeError: Cannot read properties of null`. Always check `if (element !== null)` before using it.

---

---

## ✅ Conclusion (Write in your journal)

> This experiment demonstrated the power of JavaScript's DOM manipulation capabilities on an existing
> portfolio web page. By using methods like `getElementById()`, `createElement()`, `appendChild()`,
> and `removeChild()`, page content was modified dynamically without any page reload. The experiment
> also highlighted the importance of using `addEventListener()` for clean, professional event handling,
> and reinforced best practices like caching DOM references to improve performance.

---

*Lab Experiment 3 · WEBL Practical · Academic Year 2025–26*
