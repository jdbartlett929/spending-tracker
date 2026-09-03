# Ledger Local — Privacy-focused Spending Tracker

Ledger Local is a polished Next.js spending dashboard that parses statements entirely in the browser. It provides a safe demo experience without accounts, a server database, or third-party AI services.

## Supported input

CSV is the only advertised format. The parser recognizes Date, Description, Merchant, Transaction, Amount, Debit, and Credit columns; quoted cells are supported. PDF/OCR support is intentionally omitted because bank layouts vary and the demo should not promise unreliable extraction.

## Analysis

- Normalizes spending, income/deposits, refunds/credits, and obvious transfers.
- Transparent, editable merchant regex rules cover Food & Dining, Groceries, Shopping, Entertainment, Subscriptions, Transportation, Gas, Utilities, Housing, Health, Travel, Education, Fees, Income, Transfers, and Other.
- Users can manually recategorize every transaction and drill down by category.
- Recurring detection finds the same normalized merchant at a similar amount 25–36 days apart and labels it **Likely Subscription**.
- Dashboard shows total spending, income, net cash flow, daily average, category mix, monthly trend, merchants, and a searchable/filterable/sortable ledger.
- `public/sample-statement.csv` exercises income, refunds, utilities, housing, and recurring charges.

## Privacy and storage

Parsing, categorization, and recurrence detection run in browser JavaScript. Transactions are stored only in that site's `localStorage` on the current browser and device. They are never uploaded to an application server or AI service. Clearing site data removes them. For a production financial product, add encryption, explicit retention controls, a threat model, and compliance review before adding accounts or server storage.

## Run and verify

```bash
npm install
npm test
npm run build
npm run dev
```

Open `http://localhost:3000`, choose **Use demo statement**, review the preview, and import it.
