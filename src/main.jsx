import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function LoanEmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");

  const errors = useMemo(() => {
    const result = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (!amount.trim() || !Number.isFinite(principal) || principal <= 0) {
      result.amount = "Enter a loan amount greater than zero.";
    } else if (principal > 100000000) {
      result.amount = "Loan amount must be ₹10 crore or less.";
    }

    if (!rate.trim() || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 50) {
      result.rate = "Enter an interest rate between 0% and 50%.";
    }

    if (!tenure.trim() || !Number.isFinite(years) || years <= 0 || years > 40) {
      result.tenure = "Enter a tenure between 1 month and 40 years.";
    }

    return result;
  }, [amount, rate, tenure]);

  const result = useMemo(() => {
    if (Object.keys(errors).length > 0) return null;

    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(tenure) * 12;

    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }, [amount, rate, tenure, errors]);

  return (
    <main className="page">
      <section className="calculator">
        <div className="header">
          <div className="eyebrow">SMART FINANCIAL PLANNING</div>
          <h1>Loan EMI Calculator</h1>
          <p>Estimate your monthly installment and total loan interest.</p>
        </div>

        <div className="content">
          <div className="form">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              max="100000000"
              step="1000"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              aria-invalid={Boolean(errors.amount)}
            />
            {errors.amount && <span className="error">{errors.amount}</span>}

            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="50"
              step="0.1"
              value={rate}
              onChange={(event) => setRate(event.target.value)}
              aria-invalid={Boolean(errors.rate)}
            />
            {errors.rate && <span className="error">{errors.rate}</span>}

            <label htmlFor="tenure">Loan tenure (years)</label>
            <input
              id="tenure"
              type="number"
              min="0.0833"
              max="40"
              step="0.5"
              value={tenure}
              onChange={(event) => setTenure(event.target.value)}
              aria-invalid={Boolean(errors.tenure)}
            />
            {errors.tenure && <span className="error">{errors.tenure}</span>}
          </div>

          <div className="results" aria-live="polite">
            <div className="result-main">
              <span>Estimated monthly EMI</span>
              <strong>{result ? money(result.emi) : "—"}</strong>
              <small>Monthly payment</small>
            </div>
            <div className="result-row">
              <span>Total interest</span>
              <strong>{result ? money(result.totalInterest) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Total repayment</span>
              <strong>{result ? money(result.totalPayment) : "—"}</strong>
            </div>
            <div className="result-row">
              <span>Principal amount</span>
              <strong>{result ? money(Number(amount)) : "—"}</strong>
            </div>
            {!result && <p className="hint">Please correct the inputs to calculate your EMI.</p>}
          </div>
        </div>

        <footer>
          Calculation uses the standard reducing-balance EMI formula. Actual lender
          charges, fees, and repayment terms may differ.
        </footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LoanEmiCalculator />
  </React.StrictMode>
);
