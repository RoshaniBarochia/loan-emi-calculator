# Loan EMI Calculator

A small responsive React web app that calculates a loan's monthly EMI, total interest, and total repayment.

## Features

- Inputs for loan amount, annual interest rate, and tenure in years
- Input validation with helpful error messages
- Calculates monthly EMI, total interest, and total repayment
- Handles a 0% interest rate
- Responsive layout for desktop and mobile
- INR currency formatting

## Tech stack

- React
- JavaScript
- Vite
- CSS

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS version recommended).
2. Download and unzip this project.
3. Open the project folder in VS Code or a terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total monthly installments (tenure in years × 12)

For a 0% interest rate, EMI is principal divided by the number of months.

## Build for production

```bash
npm run build
```

The generated production files are placed in the `dist` folder.

## Publish or share

- **CodeSandbox:** Create a new React/Vite sandbox and upload/import the project files, or import the GitHub repository after publishing it.
- **GitHub:** Create a new repository, then upload the project files or push them using Git.

This is a demo calculator. Actual loan repayment amounts may vary due to lender fees, rounding, and loan terms.
