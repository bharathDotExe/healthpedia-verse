<div style="page-break-after: always"></div>

# 7. AI Features Documentation

Artificial Intelligence is the cornerstone of HealthPedia-Verse, transforming it from a static directory into an interactive, intelligent companion. The platform integrates the **Google Gemini API** (`gemini-pro`) to power its core AI features.

## 7.1 AI Medical Chatbot (`ChatAssistant.tsx`)
**Architecture & Workflow:**
1. **User Input:** The user types a query into the chat interface.
2. **State Update:** The message is appended to a local React state array (`messages`), triggering a UI re-render to show the user's message immediately.
3. **API Orchestration:** The `geminiService.ts` is invoked. It packages the user's message alongside a system prompt that dictates the AI's persona (e.g., "You are a helpful medical assistant...").
4. **Response Generation:** The Gemini model processes the prompt and returns a generated response.
5. **UI Hydration:** The response is appended to the `messages` array, and the UI updates to display the AI's advice.

**Limitations & Safety Measures:**
- **Disclaimer Enforcement:** The UI explicitly states that the AI is not a substitute for professional medical advice.
- **Temperature Control:** The API call is configured with a low `temperature` parameter (e.g., `0.2`) to reduce hallucination and ensure deterministic, highly factual responses.

## 7.2 Medical Report Analyzer (`MedicalReportReader.tsx`)
This feature bridges the physical and digital healthcare worlds, allowing users to understand their paper reports.

**AI Architecture & Data Flow:**
1. **Image Acquisition:** The user uploads a photo of a medical report.
2. **Client-Side OCR:** `tesseract.js` reads the image directly in the browser, outputting raw, unstructured text.
3. **Prompt Engineering:** The raw text is injected into a highly structured prompt in `geminiService.ts`:
   > *"You are a medical expert... Format your response as JSON with the following structure: { explanation, abnormalValues, recommendations, summary }... Here is the text: [Extracted Text]"*
4. **LLM Parsing:** The Gemini API processes the unstructured text, identifies medical anomalies, and formats the output strictly as the requested JSON.
5. **Data Extraction:** The backend service uses Regex (`/\{[\s\S]*\}/`) to safely extract the JSON string from the Markdown response provided by Gemini, and parses it into a strongly typed TypeScript object (`AnalysisResult`).
6. **Visualization:** The UI maps over the `abnormalValues` array, rendering distinct visual cards (e.g., highlighting high cholesterol in red) to make the data instantly digestible.

---

<div style="page-break-after: always"></div>

# 8. User Roles

Currently, the application architecture supports a unified user experience, but it is architected with Supabase to support Role-Based Access Control (RBAC) in the future.

## 8.1 General Public (Unauthenticated / Standard User)
- **Permissions:** Full access to read-only databases (Diseases, Medications, Viruses), usage of standalone calculators (BMI, Calorie), and basic Symptom Checking.
- **Restrictions:** Cannot save historical data (like past medical reports or heart rate logs) across sessions unless stored locally in the browser (`localStorage`).
- **Workflow:** Enters the site → Uses tools → Leaves. Data is ephemeral.

## 8.2 Authenticated User (Planned via Supabase)
- **Permissions:** Can save profiles, track historical data (Period, Pregnancy, Heart Rate), and maintain a history of AI Chatbot conversations and analyzed medical reports.
- **Workflow:** Logs in via Supabase Auth → Accesses personalized dashboard → Saves tracker data securely to the database.

## 8.3 Administrator (Planned)
- **Permissions:** Can access the backend CMS to update the databases of Diseases and Medications, view platform analytics, and manage users.

---

<div style="page-break-after: always"></div>

# 9. Database Documentation

The platform utilizes **Supabase (PostgreSQL)** for its persistent data layer, mapped via `@supabase/supabase-js`. 

## Database Architecture
Supabase provides a fully managed Postgres database. The architecture relies on Row Level Security (RLS) to ensure data privacy directly at the database layer, allowing the React frontend to query the database securely without a traditional Node.js middleware server.

## Data Flow
```text
[ React Component ] <──(Supabase Client)──> [ Supabase API Gateway ] <──> [ PostgreSQL ]
```

## Future Schema Design (Example for Trackers)
While currently relying on local state for some features, the schema design for full implementation includes:

### `profiles` Table
- `id` (UUID, Primary Key, references `auth.users`)
- `full_name` (Text)
- `created_at` (Timestamp)

### `health_logs` Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key)
- `log_type` (Enum: 'heart_rate', 'period', 'weight')
- `value` (JSONB - flexible for different tracker metrics)
- `recorded_at` (Timestamp)

## Database Optimization Best Practices
- **Indexes:** Primary keys are automatically indexed. Indexes should be added on `user_id` columns to speed up specific user queries.
- **JSONB:** Using JSONB for `value` in the `health_logs` table allows the schema to adapt to new health trackers without requiring database migrations.

---

<div style="page-break-after: always"></div>

# 10. API Documentation

## 10.1 External API: Google Gemini
**Purpose:** AI Generation and Analysis.
- **Endpoint:** `POST https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent`
- **Authentication:** Query parameter `?key=GEMINI_API_KEY`
- **Request Payload:**
  ```json
  {
    "contents": [{ "parts": [{ "text": "Prompt string here" }] }],
    "generationConfig": { "temperature": 0.2, "maxOutputTokens": 2048 }
  }
  ```
- **Response Handling:** The application expects a JSON payload containing `candidates[0].content.parts[0].text`. The service explicitly catches errors and returns a fallback mock response to prevent application crashes.

## 10.2 Supabase API
**Purpose:** Authentication and Database operations.
- **Endpoint:** Managed via `import.meta.env.VITE_SUPABASE_URL`
- **Authentication:** Handled automatically by the `@supabase/supabase-js` client using the `VITE_SUPABASE_PUBLISHABLE_KEY`.
- **Usage:** Initialized in `src/integrations/supabase/client.ts` with local storage persistence enabled for session management.
