# Data Explorer Template

Use this template for SQL/query builders, API request explorers, regex builders, report builders, filters, data pipeline choices, and structured data workflows.

## Inputs to gather or infer

- Data source type: SQL database, API, log files, CSV, event stream, metrics store, etc.
- Available schema or sample records, if present.
- Target user: analyst, engineer, product manager, executive, operator.
- Desired output: SQL, API call, regex, pipeline spec, report brief, or natural-language request.

If real schemas or examples exist in the repository/vault, read them. If not, use a clearly marked synthetic schema with realistic names.

## Control groups

Include groups relevant to the target:

- Entity/table/resource selection.
- Fields/metrics/dimensions.
- Filters and conditions.
- Time range and granularity.
- Join/relationship strategy.
- Aggregation and grouping.
- Sorting and limits.
- Output format: table, JSON, CSV, chart-ready data, narrative summary.
- Safety/performance options: limit rows, avoid PII, use read-only query, explain plan reminder.
- Advanced options: regex flags, API headers, pagination, retry policy, pipeline schedule.

## Preview requirements

Use a three-part preview when useful:

- visual summary of selected data flow or query intent
- generated query/API/regex/spec panel
- small mock result table or response preview

Never claim that the playground executed a real query unless it actually does. Prefer labels like `Generated SQL` and `Mock result preview`.

## Preset examples

Create presets that fit the request. Typical options:

- Recent Activity: recent records, timestamp filter, moderate limit.
- Executive Summary: aggregated metrics, grouped by business dimension.
- Debug Deep Dive: detailed fields, narrow filters, trace identifiers.
- Compliance Safe: excludes PII, read-only, limited columns, auditable filters.
- Performance Friendly: indexed filters, row limit, coarse aggregation.

## Prompt output style

The output can be either generated code/spec or a natural-language instruction. Prefer natural-language with embedded code when appropriate. Example shape:

```text
Build a read-only SQL query for the orders dataset that summarizes revenue and order count by customer segment for the last 30 days. Filter to completed orders, exclude PII fields, group by segment and week, sort by revenue descending, and limit the result to 100 rows. Return chart-ready columns: week, segment, order_count, revenue_total.
```

If producing SQL/API/regex, include a copyable code block in the preview and still generate a natural-language instruction in the output panel.

## Implementation hints

- Escape generated code before injecting it into HTML.
- Use monospace styling for query/spec preview.
- Keep fake data small and realistic.
- Make safety defaults conservative: read-only, limited rows, no PII.
- Clearly distinguish generated artifacts from mock results.
