# Smart Host

Hotel room optimization app built with React.

## What it does

Helps optimize room allocation between Premium and Economy rooms to maximize revenue. You enter how many rooms are available, and it calculates the best way to allocate guests to maximize earnings.

## Features

- Simple input for Premium and Economy room counts
- Auto-calculates optimal revenue
- Shows usage stats and total revenue
- Works on mobile and desktop
- Clean dark UI with background image

## Tech

- React + Vite
- Plain CSS

## Setup

Install dependencies:
```bash
npm install
```

Run dev server:
```bash
npm run dev
```

App runs on http://localhost:4020

Build for production:
```bash
npm run build
```

## How to use

1. Enter number of free Premium rooms
2. Enter number of free Economy rooms
3. See the optimized allocation and revenue

Pretty straightforward!

## Structure

```
src/
├── App.jsx          # main component
├── App.css          # styles
├── util.js          # optimization logic
├── assets/          # images
└── main.jsx         # entry point
```
