# Country Holidays App

An Angular 19 application that allows users to search for countries, view their public holidays, and see neighboring countries. The project uses **Angular Material** for UI components and **Tailwind CSS** for utility-first styling.

---

## Features

- Search for countries using an autocomplete input
- View details about a country, including:
  - List of public holidays for the selected year
  - Ability to switch between years (2020–2030)
- Navigation between Home page and Country page
- Minimalist and responsive UI using Angular Material + Tailwind CSS
- API base URL configurable via Angular environments

---

## Architecture

- **Standalone Components**
- **Services** for API calls:
  - `CountryService` — fetches countries and country details
  - `HolidayService` — fetches public holidays
- **Environment Configuration** for API base URL:
  - `src/environments/environment.ts` (development)
  - `src/environments/environment.prod.ts` (production)
- **Routing**
- **Angular Material**
- **Tailwind CSS** used for minimal custom styling


##Additional Libraries / Frameworks Used

Angular Material — UI components
Tailwind CSS — Utility-first CSS framework
RxJS — Reactive programming with observables

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/country-holidays-app.git
cd country-holidays-app

2. Install dependencies:

npm install

3. (Optional) If you want to run Tailwind JIT compilation, ensure tailwindcss is installed:
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

---

## Running the App:

ng serve
