# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A tiny task-list web page in plain HTML, CSS and JavaScript, used as practice material for Claude Code on the web. `README.md` lists the lesson exercises (fix bugs, add localStorage persistence, All/Active/Done filters, dark mode, and so on). Read it when a request refers to "the exercises" or "the bugs".

## Running

There's no build step, package manager, linter or test suite. Open `index.html` directly in a browser (it works over `file://`).

To check behaviour headlessly, drive the page with the pre-installed Playwright, using `require('playwright')` and `chromium.launch()` to load `file://<repo>/index.html`. Then interact with `#task-input`, `form button`, `#task-list li` (checkbox, `span`, Delete button), `#clear-done` and `#counter`.

## Architecture

- All state lives in the `tasks` array in `script.js` (`{ text, done }` objects). Nothing is persisted yet, so a refresh resets to the three starter tasks.
- `render()` is the only place the DOM is updated. It clears `#task-list`, rebuilds every `<li>` from `tasks`, attaches per-item listeners (checkbox change, Delete click) that close over `task`/`index`, and recomputes `#counter`. Every mutation follows the pattern "change `tasks`, then call `render()`".
- `index.html` provides only static containers. List items are created in JS, and `style.css` styles them by structure (`li`, `li span`, `li.done span`, `li button`).
