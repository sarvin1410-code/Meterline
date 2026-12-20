# Meterline – Project Retrospective

## 1. The Hardest Bug I Encountered

One of the biggest challenges during development was connecting the workload form, model selection and cost calculation logic correctly.

Initially, I found it difficult to understand how changes in the selected provider, model and token inputs should update the estimated monthly cost. I worked through the components step by step, checked the calculations and tested different model selections.

Using the browser and local development environment helped me identify whether the issue was related to the input or the calculation logic.

This experience taught me the importance of testing individual features rather than changing several parts of the application at once.

## 2. A Decision I Reversed

During development, I initially focused on building the interface before fully understanding how the workload inputs should connect to the model comparison logic.

I changed my approach and started organizing the model catalogue, workload inputs and cost calculation functions into separate files.

This made the application easier to understand and maintain.

I learned that planning the structure before adding more features can reduce confusion during development.

## 3. How My Intake Prompt Evolved

The plain-English AI intake feature was part of the assignment requirements. However, I did not complete a working LLM intake implementation during this development period.

I learned that an intake feature needs more than a prompt. It also needs structured output, schema validation, error handling and a manual fallback.

A future implementation should test descriptions containing multiple workloads, missing token values and ambiguous model names.

## 4. How I Used AI Coding Tools

I used ChatGPT as a learning and coding assistant throughout the project.

It helped me understand Next.js, React, TypeScript, component structure, cost calculations, GitHub and Vercel deployment.

I asked questions whenever I encountered unfamiliar concepts and used step-by-step guidance to understand the implementation.

I also learned that AI-generated suggestions should not be accepted without checking them. Model names, pricing information and technical recommendations need verification against official documentation.

I remain responsible for understanding and testing the code before submission.

## 5. Self-Rating

**Discipline – 8/10:** I consistently worked on the assignment and managed my development time alongside personal responsibilities.

**Code Quality – 6/10:** I implemented separate components and functions but still need more testing and refinement.

**Design Sense – 7/10:** I focused on making the interface understandable and useful for workload cost comparison.

**Problem-Solving – 7/10:** I worked through development and deployment challenges with step-by-step debugging.

**Product Thinking – 7/10:** I understood the importance of helping users compare model costs and make informed decisions.

## Final Reflection

Building Meterline was a valuable learning experience. I gained practical exposure to Next.js, TypeScript, React, GitHub and Vercel deployment.

As someone restarting a career in web development, this project helped me improve my confidence, problem-solving approach and understanding of building a web application.