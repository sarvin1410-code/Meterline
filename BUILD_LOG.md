# Meterline – Build Log

## Day 1 — 2026-12-17
**Hours worked:** 3
**Shipped today:** Started the Meterline project, reviewed the assignment requirements and planned the application structure.
**Learned:** Understood the purpose of LLM cost optimization and workload estimation.
**Stuck on:** Understanding the requirements and planning the application structure.
**Tomorrow:** Build the initial application interface and workload inputs.

## Day 2 — 2026-12-18
**Hours worked:** 5
**Shipped today:** Developed the initial Meterline interface and started implementing workload inputs and AI model selection.
**Learned:** Practiced React components, TypeScript and Next.js development.
**Stuck on:** Understanding component structure and connecting user inputs to application logic.
**Tomorrow:** Continue model comparison and cost calculations.

## Day 3 — 2026-12-19
**Hours worked:** 7
**Shipped today:** Worked on the model catalogue, workload form, cost calculations and model comparison features.
**Learned:** Improved understanding of reusable components and deterministic cost calculations.
**Stuck on:** Debugging and connecting application components.
**Tomorrow:** Test the application and prepare deployment.

## Day 4 — 2026-12-20
**Hours worked:** 7
**Shipped today:** Tested model selection and cost updates, created the GitHub repository, pushed the project to GitHub and deployed Meterline using Vercel. Started preparing assignment documentation.
**Learned:** Learned GitHub repository management, Git commands and Vercel deployment.
**Stuck on:** Completing the remaining assignment requirements and documentation.
**Tomorrow:** Complete documentation, testing and final submission.

## Latest Development Updates — December 21, 2026

### Public Report Implementation
- Created a public report retrieval API using a report ID.
- Added a public report page at `/reports/[id]`.
- Connected the public report page to the report retrieval API.
- Replaced raw JSON output with a formatted report interface.
- Added sections for current cost, optimized cost, workload count, recommended model, and workload details.

### Database and Production Deployment
- Configured the Neon PostgreSQL connection for Vercel production.
- Resolved the production database connection issue.
- Verified report saving on the live application.
- Verified the formatted public report page on the live deployment.
- Pushed the latest implementation to the GitHub main branch.

### Latest Commit
- Commit: `356858e`
- Message: `Improve public report page design`
