# Meterline – LLM Cost Optimizer

Meterline is a web application designed to help developers and businesses estimate their monthly Large Language Model (LLM) workload costs and compare model pricing options.

## Live Demo

https://meterlinellm.vercel.app

## Project Repository

https://github.com/sarvin1410-code/Meterline

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- GitHub
- Vercel

## Features

- AI provider and model selection.
- Monthly workload input.
- Estimated monthly cost calculation.
- AI model cost comparison.
- Cost-saving recommendations.
- Browser-based workload persistence.


## Screenshots

### Homepage
![Meterline Homepage](<screenshot cr/homepage.png>)

### Model Comparison
![Model Comparison](<screenshot cr/model comparision.png>)

### Cost Results
![Cost Results](<screenshot cr/cost result.png>)

## Demo Video

[Watch or download the demo video](<Demo Vedio/Create Next App - Google Chrome 2026-12-20 23-05-04.mp4>)

## Getting Started

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

Clone the repository:

```bash
git clone https://github.com/sarvin1410-code/Meterline.git
```

Navigate to the project:

```bash
cd Meterline
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

The application is deployed on Vercel.

Live URL: https://meterlinellm.vercel.app

## Design and Technical Decisions

1. **Next.js:** Selected for its React-based application development and deployment support.
2. **TypeScript:** Used for type safety and maintainability.
3. **Local Storage:** Used to preserve workload information across browser reloads.
4. **Deterministic Cost Calculations:** Cost calculations are performed using application logic rather than AI-generated calculations.
5. **Vercel:** Selected for convenient GitHub integration and automatic deployment.

## Future Improvements

- Add validated plain-English workload intake.
- Integrate a persistent backend for lead capture.
- Implement shareable result reports.
- Expand automated testing and accessibility checks.

## Latest Implementation Updates

### Public Cost Reports
- Implemented report saving using the Neon PostgreSQL database.
- Added an API endpoint to retrieve saved reports using a unique report ID.
- Implemented shareable public report URLs.
- Added a formatted public report page displaying cost summaries, recommended model information, and workload details.
- Added loading and error states for public report retrieval.
- Public report API removes selected personal fields before returning report data.

### Deployment
- Application deployed using Vercel.
- Database connected using the `DATABASE_URL` environment variable.
- Latest public report page improvements deployed to production.

### Live Links
- **Live Application:** https://meterlinellm.vercel.app
- **GitHub Repository:** https://github.com/sarvin1410-code/Meterline
