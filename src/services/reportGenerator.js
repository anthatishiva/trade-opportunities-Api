export function generateMarkdown(sector, analysis, data) {
  return `
# Trade Opportunities Report – ${sector}

## Sector Overview
Analysis of ${sector} sector in India.

## Market Signals
${data}

## AI Insights
${analysis}

## Trade Opportunities
- Growth-oriented companies
- Export-focused firms

## Risks
- Regulatory changes
- Market volatility

## Conclusion
The ${sector} sector shows potential trade opportunities with manageable risks.
`;
}
