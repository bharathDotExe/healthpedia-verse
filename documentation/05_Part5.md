<div style="page-break-after: always"></div>

# 17. Interview & Viva Preparation

This section contains a comprehensive list of technical and conceptual questions designed for project presentations, viva examinations, and technical interviews based on the HealthPedia-Verse project.

## Section A: Project Overview & System Design

**1. What is the core objective of the HealthPedia-Verse project?**
**Answer:** The core objective is to democratize healthcare information by providing a unified platform where users can access verified medical information, utilize AI-powered tools to understand complex medical reports, and track personal health metrics without needing to switch between multiple disjointed applications.

**2. Explain the high-level architecture of your application.**
**Answer:** The application uses a Client-Heavy, Serverless architecture. The frontend is a Single Page Application (SPA) built with React and Vite. Instead of a traditional monolithic Node.js/Express backend, we rely on managed third-party services: Google Gemini API for all Artificial Intelligence processing and Supabase (PostgreSQL) for our persistent data layer. The client handles rendering, state management, and API orchestration directly.

**3. Why did you choose Vite over Create React App (CRA)?**
**Answer:** Vite was chosen for its vastly superior developer experience and build performance. CRA uses Webpack, which bundles the entire application before it can be served during development, causing slow start times. Vite uses ESBuild (written in Go), which pre-bundles dependencies 10-100x faster, and uses native ES modules to provide instant Hot Module Replacement (HMR).

**4. How does the Medical Report Analyzer work? Explain the data flow.**
**Answer:** When a user uploads a report image, we use Tesseract.js to perform Optical Character Recognition (OCR) directly in the browser. This extracts the raw text. We then send this raw text to the Google Gemini API using a strict, structured prompt requesting a JSON response containing simple explanations and abnormal value flags. Once Gemini returns the JSON, our React frontend parses it and renders visual cards for the user.

**5. What are the advantages of doing OCR on the client-side instead of the backend?**
**Answer:** Client-side OCR using WebAssembly (via Tesseract.js) provides significant privacy benefits because the user's sensitive medical images are never uploaded to our servers. It also reduces our server bandwidth and compute costs, allowing the application to scale infinitely at a lower cost.

**6. If this app scales to 1 million users, what parts of your architecture would fail first?**
**Answer:** Since we use serverless APIs, the compute layer (React on CDN) scales effortlessly. However, the external API rate limits (Google Gemini API limits per minute) would fail first. To mitigate this, we would need to implement an API Gateway pattern with load balancing, caching for identical queries, and request queuing.

**7. How do you ensure the AI does not give fatal medical advice?**
**Answer:** We implement multiple safeguards. First, via prompt engineering, we strictly instruct the LLM to act as an assistant, not a doctor. Second, we use a low temperature setting (0.2) to reduce hallucination and ensure deterministic answers. Finally, at the UI level, we enforce permanent, un-hideable disclaimers stating that the AI output is not professional medical advice.

## Section B: Frontend Framework (React & TypeScript)

**8. What is the Virtual DOM and how does React use it in this project?**
**Answer:** The Virtual DOM is a lightweight JavaScript representation of the actual HTML DOM. When state changes in our application (e.g., a user types in the chat), React creates a new Virtual DOM, compares it to the previous one (a process called "diffing"), and calculates the minimum number of changes required. It then updates the actual DOM in one highly optimized batch, ensuring fast performance.

**9. Why did you use TypeScript instead of standard JavaScript?**
**Answer:** TypeScript provides static typing, which allows us to catch errors during development (compile-time) rather than when the user is using the app (runtime). For example, by defining an `AnalysisResult` interface for the medical report data, the IDE ensures we don't accidentally try to render a property that doesn't exist, preventing fatal crashes.

**10. What is the difference between `useState` and `useRef`? Where would you use them?**
**Answer:** `useState` is used for data that, when changed, should trigger the component to re-render (e.g., opening a modal, or the current text in an input field). `useRef` is used to store a mutable value that does *not* cause a re-render when changed, or to directly access an HTML DOM element (like accessing a file `<input>` to trigger an upload programmatically).

**11. Explain how you handled routing in this application.**
**Answer:** We used `react-router-dom` v6. It intercepts browser URL changes and swaps out React components without making a full HTTP request to the server for a new HTML page. This is what creates the seamless, app-like "Single Page Application" experience.

**12. How does `@tanstack/react-query` improve upon standard `useEffect` fetching?**
**Answer:** If we used `useEffect` to fetch data, we would have to manually manage loading states, error states, and caching. React Query handles all of this automatically. It caches the data, automatically deduplicates multiple requests for the same data, and performs background refetching (stale-while-revalidate), making the app feel much faster and more resilient.

## Section C: UI/UX & Styling

**13. Why did you choose Tailwind CSS over standard CSS or SASS?**
**Answer:** Tailwind is a utility-first framework. Instead of writing custom CSS classes and context-switching between files, we apply styling directly in the JSX (e.g., `className="text-red-500 font-bold"`). This prevents CSS bloat, ensures a completely consistent design system, and automatically removes unused CSS during the production build.

**14. What is `shadcn/ui` and how is it different from Material UI or Bootstrap?**
**Answer:** Material UI and Bootstrap are traditional component libraries distributed as npm packages; they are hard to customize. `shadcn/ui` is a collection of beautifully designed, accessible components that are copy-pasted directly into our source code. This gives us 100% control over the markup and styling while still benefiting from complex accessibility logic provided by Radix UI.

**15. How did you ensure the application is accessible (a11y)?**
**Answer:** By using Radix UI primitives (via shadcn/ui), our interactive elements automatically support keyboard navigation (Tab, Enter, Space), screen reader announcements (ARIA attributes), and focus trapping inside modals. We also used Tailwind to ensure high color contrast ratios for readability.

## Section D: State Management & Data Flow

**16. How is the global Language state managed in your app?**
**Answer:** We used the React Context API. We created a `LanguageContext` that holds the current language state and a function to update it. We wrapped our entire `App` in the `<LanguageProvider>`. This allows any deeply nested component (like a button deep inside the Tracker) to access the current language without needing to pass the prop down through every intermediate component (preventing "prop drilling").

**17. What is "Prop Drilling" and how did you avoid it?**
**Answer:** Prop drilling occurs when you pass data from a top-level component down through multiple layers of intermediate components that don't need the data, just to reach a deeply nested child that does. We avoided this by using the Context API for global UI state and React Query for server data state.

**18. Explain the component lifecycle in React hooks.**
**Answer:** With hooks, the lifecycle is managed primarily by `useEffect`. 
- **Mounting:** Code inside `useEffect` with an empty dependency array `[]` runs once when the component appears.
- **Updating:** Code inside `useEffect` with variables in the dependency array `[someVar]` runs whenever those variables change.
- **Unmounting:** If the `useEffect` returns a function, that cleanup function runs when the component is removed from the screen (e.g., used to clear a timer).
