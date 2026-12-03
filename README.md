# Lost & Found Web Application

A responsive web application that helps users report lost or found items, search through existing listings, and manage reports effortlessly.

## Key Features

* **Full CRUD Reports:** Create new lost or found reports, edit existing entries, and delete resolved items.
* **Live Search & Category Filtering:** Search items by name or jump directly into filtered views (`Electronics`, `Bags`, `IDs & Cards`, `Keys`, `Other`) from the home page.
* **Status Tracking:** Track whether each reported item is currently `Open` or `Closed`.
* **Persistent Dark Mode:** Manual theme toggle (`Dark Mode` / `Light Mode`) saved via `localStorage` so the chosen theme stays active across all pages and refreshes.
* **Dynamic Time-Based Greeting & Scroll Animations:** Personalized greeting message on the landing page with smooth reveal-on-scroll animations.
* **Smooth Scroll & Scroll-to-Top Button:** Quick navigation between page sections and a floating button to smoothly return to the top.
* **Interactive Navigation:** Hover highlights and active page indicators across a consistent navigation bar.
* **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens.

## Pages

* **Home Page (`index.html`):** Dynamic greeting, step-by-step "How It Works" guide, clickable category cards, and smooth scroll navigation.
* **Dashboard (`dashboard.html`):** Searchable and filterable table of all reported items with quick actions to add, edit, or delete reports.
* **Report Form (`report.html`):** Form for submitting new lost/found reports or updating existing item details.
* **Custom 404 Page (`404.html`):** Friendly fallback error page with quick navigation back to the Home Page or Dashboard.

## Technologies Used

* **HTML5**
* **CSS3** (Custom responsive layouts, Grid/Flexbox, scroll animations & Dark Mode styling)
* **JavaScript** (DOM manipulation, search/category filtering, dynamic greetings & `localStorage` persistence)

## Project Structure

```
├── index.html
├── dashboard.html
├── report.html
├── 404.html
├── css/
├── js/
└── images/
```

## How to Run

1. Download or clone the project folder.
2. Open `index.html` in any web browser (or open with VS Code Live Server).

## Team Members

* **Member 1:** Malak Ahmed
* **Member 2:** Hla Hamdy
* **Member 3:** Mohannad Hamed
* **Member 4:** Mohamed Gomaa