# Meterline – Product Metrics

## 1. North Star Metric

**Monthly Workloads Successfully Evaluated**

This metric measures how many workload evaluations users complete each month.

It reflects whether Meterline is helping users understand their AI workload costs.

## 2. Input Metrics

### Workload Completion Rate
Percentage of users who start entering workload information and successfully complete an evaluation.

### Model Comparison Engagement
Percentage of completed evaluations where users explore alternative model options.

### Report Sharing Rate
Percentage of completed evaluations that users choose to share.

## 3. Initial Instrumentation

A future production version should track:

- Workload form starts and completions.
- Selected AI providers and models.
- Cost comparison interactions.
- Report generation.
- Share actions.
- Lead form submissions.

Tracking should avoid collecting unnecessary personal or sensitive information.

## 4. Direction-Changing Metric

If users frequently start workload evaluations but rarely complete them, the workload form may be too complicated.

This would indicate a need to simplify the user experience and improve input guidance.

## 5. Product Improvement

Metrics should be reviewed regularly to understand user behaviour and identify opportunities to improve workload estimation, model comparisons and the overall experience.

## 6. Current Limitations

The current prototype does not have a production analytics or event-tracking system. These metrics are proposed for future implementation rather than measured results.