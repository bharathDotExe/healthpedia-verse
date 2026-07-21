<div style="page-break-after: always"></div>

# 4. Technology Stack

HealthPedia-Verse is constructed using a robust, modern technology stack that prioritizes developer experience, application performance, and user interface aesthetics.

## Core Framework
- **React (v18.3.1):** The core JavaScript library for building the user interface. Chosen for its component-based architecture, virtual DOM for rendering performance, and massive ecosystem.
- **TypeScript (v5.5.3):** A strict syntactical superset of JavaScript that adds optional static typing. It is crucial for maintaining a large codebase, catching errors at compile-time rather than runtime, and providing superior intellisense in IDEs.
- **Vite (v5.4.1):** The build tool and development server. Chosen over Webpack/Create React App for its incredibly fast Hot Module Replacement (HMR) and optimized build speeds using ESBuild.

## UI & Styling
- **Tailwind CSS (v3.4.11):** A utility-first CSS framework. It allows for rapid UI development without writing custom CSS files. It ensures styling consistency and significantly reduces the final CSS bundle size.
- **shadcn/ui:** A collection of re-usable components. Unlike traditional component libraries, shadcn/ui components are copied directly into the codebase (`src/components/ui/`), allowing absolute customization.
- **Radix UI:** The underlying accessible primitives used by shadcn/ui (e.g., Dialog, Popover, Select). It handles complex accessibility (a11y) requirements like keyboard navigation and screen reader support out of the box.
- **Framer Motion:** Used for complex, fluid, and physics-based animations (like page transitions and element reveals) that enhance the premium feel of the application.
- **Lucide React:** A beautiful, consistent icon library.

## Data Management & Networking
- **React Query (@tanstack/react-query):** Powerful asynchronous state management. It handles caching, background updates, and stale data fetching automatically.
- **React Router DOM (v6):** Handles client-side routing, enabling the Single Page Application (SPA) experience without browser reloads.

## AI & Advanced Features
- **Google Gemini API:** The Large Language Model (LLM) powering the chat assistant and medical report analysis. Chosen for its advanced reasoning capabilities and generous developer access.
- **Tesseract.js (v4.1.1):** A pure Javascript port of the popular Tesseract OCR engine. It runs directly in the browser via WebAssembly, allowing the app to extract text from uploaded medical report images without sending the image to a server (improving privacy).
- **Date-fns:** A comprehensive, modern JavaScript date utility library used extensively in the Period and Pregnancy trackers for date math.

## Backend & Infrastructure
- **Supabase:** An open-source Firebase alternative. While the frontend handles the core logic, the Supabase client (`@supabase/supabase-js`) is integrated and configured in the architecture to support future user authentication and database persistence.
- **ESLint & Prettier:** Ensures code quality and consistent formatting across the team.

---

<div style="page-break-after: always"></div>

# 5. Folder Structure

The project follows a modular, feature-based folder structure designed for scalability and separation of concerns.

```text
healthpedia-verse/
├── public/                 # Static assets (images, icons) served directly
├── supabase/               # Backend configuration for Supabase
│   └── functions/          # Edge functions (if applicable)
├── src/                    # Main application source code
│   ├── components/         # Reusable React components
│   │   ├── calculators/    # BMI, Calorie calculators
│   │   ├── chatbot/        # Chat interface components
│   │   ├── health-tools/   # Trackers and mental health tools
│   │   ├── layout/         # Headers, Footers, Navigation
│   │   ├── report-reader/  # OCR and report analysis UI
│   │   ├── symptom-checker/# Interactive symptom selection
│   │   └── ui/             # shadcn/ui generic primitives
│   ├── contexts/           # React Context providers (e.g., LanguageContext)
│   ├── data/               # Static mock data or initial database seeds
│   ├── hooks/              # Custom React hooks (e.g., use-toast)
│   ├── integrations/       # External service configurations
│   │   └── supabase/       # Supabase client instantiation
│   ├── lib/                # Utility functions and shared constants
│   ├── models/             # TypeScript interfaces and type definitions
│   ├── pages/              # Top-level route components (Views)
│   ├── services/           # API interaction logic (e.g., geminiService.ts)
│   ├── types/              # Global TypeScript types (medical-report.ts)
│   └── utils/              # Helper functions (languageUtils.ts)
├── .env                    # Environment variables (API keys)
├── components.json         # shadcn/ui configuration
├── package.json            # Project dependencies and npm scripts
├── tailwind.config.ts      # Tailwind CSS theme and design system config
├── tsconfig.json           # TypeScript compiler configuration
└── vite.config.ts          # Vite bundler configuration
```

### Key Directory Responsibilities:
- **`src/pages/`**: Contains the "Screens" of the app. These components should ideally not contain complex UI logic, but rather compose components from `src/components/`.
- **`src/components/ui/`**: Strict atomic design. These are dumb components (buttons, inputs) that rely entirely on props.
- **`src/services/`**: Abstracts away network requests. The UI should never call `fetch` directly; it calls a service method.

---

<div style="page-break-after: always"></div>

# 6. Feature Documentation

## 6.1 Medical Information Search (Diseases, Medications, Viruses)
**Purpose:** Provides a vast, easily navigable encyclopedia of medical knowledge.
**Workflow:** 
1. User navigates to `/diseases`, `/medications`, or `/viruses`.
2. A list of medical entities is rendered.
3. The user utilizes a search bar to filter the list instantly.
4. Clicking an item navigates to a detailed view (`/details/:type/:id`).
**Implementation:** Powered by optimized React components. The data is mapped iteratively. The detail view uses React Router's dynamic URL parameters (`useParams`) to fetch and render the specific entity's data.

## 6.2 Symptom Checker
**Purpose:** Assists users in correlating their physical symptoms with potential conditions to decide if they need professional medical attention.
**Implementation:** Located in `src/pages/SymptomChecker.tsx`. 
**Frontend Workflow:** It utilizes a multi-step form or interactive selection process where users check off symptoms. Based on the selected combination, it cross-references an internal mapping to suggest possible causes.

## 6.3 Health Tools Suite
The platform includes several standalone tools located in `src/components/health-tools/` and `src/components/trackers/`.

### Period Tracker (`PeriodTracker.tsx`)
**Purpose:** Helps individuals track their menstrual cycle and predict future periods and ovulation windows.
**Implementation:** Utilizes `date-fns` for precise calendar mathematics. It calculates future dates based on a user-provided last period date and average cycle length.

### Pregnancy Tracker (`PregnancyTracker.tsx`)
**Purpose:** Tracks pregnancy milestones based on the estimated due date or last menstrual period.
**Implementation:** Renders a progress bar and provides week-by-week developmental information.

### Heart Rate Tracker (`HeartRateTracker.tsx`)
**Purpose:** Allows users to log their heart rate over time to monitor cardiovascular health.
**Implementation:** Utilizes Recharts (`recharts`) to visually plot heart rate data points on an interactive line chart.

### Diet Recommendation & Calorie Calculator
**Purpose:** Provides nutritional guidance and helps users calculate their daily caloric needs based on their Basal Metabolic Rate (BMR).
**Implementation:** Uses standard medical formulas (like the Mifflin-St Jeor equation) inside `BMICalculator.tsx` and `CalorieCalculator.tsx` to process user input (weight, height, age, gender, activity level) and output personalized metabolic targets.

## 6.4 Language Translator
**Purpose:** Ensures the platform is accessible to non-English speakers.
**Implementation:** Managed by `LanguageContext.tsx` and utility maps in `languageUtils.ts`. It acts as a global state wrapper, allowing components to subscribe to the current language and swap text labels dynamically.
