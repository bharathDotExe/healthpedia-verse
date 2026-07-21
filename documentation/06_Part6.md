## Section E: Database, APIs, & Integrations

**19. What is Supabase and why use it instead of Firebase?**
**Answer:** Supabase is an open-source Firebase alternative. We chose it because it is built on top of a standard, relational PostgreSQL database, whereas Firebase uses a proprietary NoSQL database. PostgreSQL allows for complex relational queries, strict data integrity, and no vendor lock-in.

**20. Explain what Row Level Security (RLS) is in Supabase.**
**Answer:** RLS is a PostgreSQL feature that allows us to write policies determining which users can read or write which rows of data. Instead of writing a complex Node.js backend to check if a user owns a specific health log, we write a database policy: `auth.uid() = user_id`. This means the database itself securely rejects unauthorized queries, allowing our frontend to safely talk directly to the database.

**21. How did you handle OCR in the Medical Report Analyzer?**
**Answer:** We used `tesseract.js`, a WebAssembly port of the Tesseract OCR engine. When an image is uploaded, we initialize a web worker thread so the heavy image processing doesn't freeze the UI. The engine scans the pixels, recognizes the text, and returns a raw string.

**22. How did you integrate the Google Gemini API?**
**Answer:** We implemented a dedicated service file (`geminiService.ts`). It takes the user's input, formats it into a specific prompt string, and makes an HTTP POST request to the Google Generative Language API endpoint (`v1/models/gemini-pro:generateContent`). We pass the API key securely via an environment variable.

**23. How do you force the Gemini AI to return structured JSON instead of a conversational paragraph?**
**Answer:** Through strict Prompt Engineering. In the prompt, we explicitly state: "Format your response as JSON with the following structure..." We then provide the exact JSON keys required. Because LLMs sometimes wrap JSON in markdown blocks (e.g., \`\`\`json), we use a Regular Expression (`/\{[\s\S]*\}/`) on the response to extract only the JSON object before calling `JSON.parse()`.

**24. What happens if the Gemini API goes down or returns a 500 error?**
**Answer:** Our `geminiService.ts` is wrapped in a `try...catch` block. If the `fetch` request fails, or if the JSON parsing fails, the `catch` block intercepts the error. Instead of crashing the app, it returns a hardcoded "fallback" JSON object containing a polite error message (e.g., "We couldn't analyze your report at this time"). The UI renders this fallback gracefully.

## Section F: Deployment & DevOps

**25. What is Vite and how does it handle the build process?**
**Answer:** Vite is a build tool. When we run `npm run build`, Vite takes our React and TypeScript code, compiles the TypeScript into standard JavaScript, resolves all our `import` statements, minifies the code (removes spaces/comments to reduce file size), and outputs highly optimized static assets (HTML, CSS, JS) into a `dist/` directory, ready to be hosted on any web server.

**26. Explain what Code Splitting is and how it benefits this project.**
**Answer:** Code splitting is an optimization technique where our Javascript bundler (Rollup, via Vite) splits our application into multiple smaller chunks instead of one massive `bundle.js` file. For instance, the heavy `tesseract.js` library is only downloaded by the user when they navigate to the `/report-reader` page. This drastically reduces the initial load time of the application.

**27. What are Environment Variables and why are they important?**
**Answer:** Environment variables are configuration values that live outside of the source code. In this project, we use a `.env` file to store our `VITE_SUPABASE_URL` and `GEMINI_API_KEY`. This is crucial for security. We add `.env` to our `.gitignore` file so that our secret keys are never pushed to public GitHub repositories, preventing attackers from stealing our database access or running up our API billing.

**28. How would you deploy this application to production?**
**Answer:** Since this is a static Single Page Application (SPA) that relies on external APIs, it can be deployed to a CDN-based host like Vercel, Netlify, or AWS Amplify. We connect our GitHub repository to Vercel, define the build command (`npm run build`), and input our environment variables in the Vercel dashboard. Vercel automatically builds and deploys the app globally on their edge network every time we push code to the `main` branch.

**29. What is a Progressive Web App (PWA) and how could you upgrade HealthPedia-Verse to be one?**
**Answer:** A PWA is a web application that acts like a native mobile app. It can be installed on the home screen and work offline. To upgrade HealthPedia-Verse, we would need to add a `manifest.json` file (to define app icons and colors) and implement a Service Worker. The Service Worker would intercept network requests and cache our HTML/CSS/JS files and some API responses so the app could load even without an internet connection.

**30. How do you manage technical debt in a project of this size?**
**Answer:** By maintaining strict architectural boundaries. We separate UI components from business logic (services) and state management. We enforce coding standards using ESLint and Prettier. Furthermore, using TypeScript ensures that as the project grows and APIs change, the compiler will flag any broken interfaces immediately, preventing technical debt from accumulating into runtime errors.
