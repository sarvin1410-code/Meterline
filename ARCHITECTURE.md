# Meterline – System Architecture

## 1. Overview

Meterline is a Next.js application that helps users estimate monthly LLM workload costs and compare model pricing options.

The application uses React and TypeScript for its interface and application logic.

## 2. Technology Stack

- **Frontend:** Next.js and React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data persistence:** Browser localStorage
- **Version control:** Git and GitHub
- **Deployment:** Vercel

## 3. System Architecture

```text
             User
               |
               v
       Meterline Web App
          (Next.js)
               |
               v
       Workload Form
               |
       +-------+-------+
       |               |
       v               v
  Model Catalogue   User Inputs
       |               |
       +-------+-------+
               |
               v
       Cost Calculation
               |
               v
       Model Comparison
               |
               v
       Cost and Savings
          Display
               |
               v
        Browser Storage
          (localStorage)
```

## 4. Application Data Flow

1. The user opens the Meterline application.
2. The user selects an AI provider and model.
3. The user enters workload details such as monthly requests and token usage.
4. The application uses the model catalogue and cost calculation functions.
5. Estimated costs and model comparisons are displayed.
6. Workload information is saved in browser localStorage.

## 5. Cost Calculation Approach

Cost calculations are handled through deterministic TypeScript functions.

The application uses model input and output token prices to estimate monthly workload costs.

The calculations are performed by application code rather than relying on AI-generated cost estimates.

## 6. Deployment

The source code is maintained in GitHub.

Vercel is connected to the GitHub repository and hosts the deployed application.

Live application:

https://meterlinellm.vercel.app

## 7. Cost and Performance Considerations

The current implementation performs cost calculations in the application.

Browser storage avoids requiring a database for basic workload persistence.

A future production version would require server-side validation, rate limiting, monitoring and controlled AI usage if an LLM intake feature is introduced.

## 8. Future Scalability

To support 10,000 reports per day, future improvements could include:

- A backend API for workload processing.
- A managed database for reports.
- Caching for frequently used model pricing data.
- Rate limiting and abuse protection.
- Monitoring and performance optimization.
## Public Report Architecture

### Report Saving Flow
1. The user submits a workload report from the frontend.
2. The frontend sends report data to the `/api/reports` endpoint.
3. The API stores the report in the Neon PostgreSQL database.
4. The API returns a unique report ID.
5. The frontend creates a shareable report URL.

### Public Report Retrieval Flow
1. The user opens `/reports/[id]`.
2. The public report page requests `/api/reports/[id]`.
3. The API retrieves the report from Neon using its report ID.
4. Selected personal fields are removed from the public response.
5. The frontend displays the report in a formatted layout.

### Main Components
- Frontend: Next.js and React
- Backend: Next.js API routes
- Database: Neon PostgreSQL
- Deployment: Vercel
