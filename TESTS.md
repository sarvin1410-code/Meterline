# Meterline – Testing Documentation

## 1. Testing Overview

Testing is important to ensure that workload inputs, model selection and cost calculations behave as expected.

The project was built using Next.js, React and TypeScript.

## 2. Manual Testing Performed

The following checks were performed manually during development:

| No. | Test scenario | Expected behaviour |
|---|---|---|
| 1 | Open the Meterline website | Website loads successfully |
| 2 | Select an AI provider | Available models update |
| 3 | Change the selected model | Model selection updates |
| 4 | Change monthly requests | Estimated cost updates |
| 5 | Change input token values | Cost calculation responds |
| 6 | Change output token values | Cost calculation responds |
| 7 | Change quality requirement | Model recommendations change |
| 8 | Reload the page | Saved workload information is retained |

## 3. Build Verification

The production build was successfully tested locally using:

```bash
npm run build
```

The Next.js production build completed successfully with TypeScript checks.

## 4. Deployment Verification

- GitHub repository: https://github.com/sarvin1410-code/Meterline
- Deployment platform: Vercel
- Live URL: https://meterlinellm.vercel.app

The deployed website was opened successfully in a browser.

## 5. Future Testing Improvements

- Add automated unit tests for cost calculations.
- Add component tests for workload inputs.
- Test invalid and missing input values.
- Test browser storage behaviour.
- Perform mobile responsiveness and accessibility testing.

## 6. Testing Limitations

The scenarios listed above describe manual checks performed during development. Automated test coverage and Lighthouse scores have not yet been established.## Latest Verification — December 21, 2026

### Verified Successfully
- [x] Application runs locally.
- [x] TypeScript check completed successfully.
- [x] Report saving tested locally.
- [x] Report saving tested on the live Vercel application.
- [x] Public report retrieval tested using a shareable report URL.
- [x] Formatted public report page tested locally.
- [x] Formatted public report page verified on the live deployment.

### Notes
- Public reports display cost summary cards, recommended model information, and workload details.
- Database connection uses the Neon PostgreSQL service.
