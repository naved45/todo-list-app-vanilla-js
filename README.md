# 3D To-Do List Web App (Vanilla JavaScript)

A front-end only To-Do list built with plain HTML, CSS and JavaScript (no frameworks, no libraries) with a 3D look and a colour chooser.

## Features
- Add tasks with the **Add task** button or the **Enter** key; empty input shows an error
- Mark a task complete (checkbox or click the text) - strikethrough, and the card "sinks" down
- Remove any task with its **Remove** button (flip-out animation)
- Live counter ("2 of 4 completed") and an empty-state message
- **3D design:** card tilts toward the mouse, layered depth, pressable 3D buttons, cards that flip in/out, spinning CSS cubes
- **Colour chooser:** 6 preset colours + a custom colour picker; the whole app (background, buttons, title, cubes, checkboxes) changes colour, and the choice is remembered after refresh
- Responsive, keyboard focus styles, respects "reduce motion" settings

## Screenshots
| Empty state | Validation error |
|---|---|
| ![Empty](1-empty.png) | ![Error](2-error.png) |

| Added + completed | After removing a task |
|---|---|
| ![Completed](3-added-and-completed.png) | ![Removed](4-after-remove.png) |

| Violet theme | Orange theme |
|---|---|
| ![Violet](5-theme-violet.png) | ![Orange](6-theme-orange.png) |

## Project structure
```
todo-list-app/
├── index.html      # structure: form, list, colour swatches, cubes
├── style.css       # layout, 3D effects, colour variables
├── script.js       # all the logic
├── README.md
└── 1-empty.png ... 6-theme-orange.png   # screenshots
```

## How to run
1. Open the folder in VS Code.
2. Right-click `index.html` -> **Open with Live Server** (or double-click it to open in Chrome). Use a recent Chrome/Edge/Firefox (the colour shading uses `color-mix()`).

## How it works
**To-do logic**
1. Elements are selected with `document.getElementById`.
2. **Add:** a `submit` listener calls `event.preventDefault()`, validates, then builds an `<li>` with `createElement` and `appendChild`.
3. **Complete:** a `change` listener runs `classList.toggle("completed")`.
4. **Remove:** adds a `removing` class (flip-out animation); on `animationend` the `<li>` is removed with `li.remove()`.
5. **Event delegation:** one click listener on the `<ul>` handles every Remove button, including tasks added later.
6. `updateUI()` refreshes the counter and empty message after every change.

**3D effects (CSS)**
- `perspective` on `body` gives the page depth; `transform-style: preserve-3d` on the card lets its children sit at different depths with `translateZ`.
- 3D buttons: a solid "side" `box-shadow` that shrinks with `translateY` on `:active`, so they look pressed.
- Cubes: 6 `div` faces, each rotated and pushed out with `translateZ`, then spun with `@keyframes`.
- Tilt: a `mousemove` listener turns the mouse position into small `rotateX`/`rotateY` values.

**Colours**
- One CSS variable, `--accent`, drives every colour. `setColor()` in JS updates it, so everything changes together. Darker/lighter shades are derived with `color-mix()`. The choice is saved in `localStorage`.

## Testing done
Added tasks (button and Enter), tried an empty task, completed/un-completed, removed tasks, switched colours and reloaded (colour persisted). Counter updates each time with no page reload and no console errors.

## Key concepts
DOM, event listeners, event delegation, ES6 (`const`/`let`, `textContent`), dynamic UI, CSS variables, CSS 3D transforms.


## Author
Naved - GitHub: [naved45](https://github.com/naved45)
"# todo-list-app-vanilla-js" 
