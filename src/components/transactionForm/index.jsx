
import React, { useState } from "react";

const today = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
};

const initialFormState = {
  title: "",
  amount: "",
  date: today(),
  category: "",
};

const categories = [
  "Food",
  "Groceries",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Healthcare",
  "Rent",
  "Education",
  "Utilities",
  "Other",
];

const TransactionForm = ({ type, onSubmit, loading }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (
      !formData.amount ||
      !Number.isFinite(Number(formData.amount)) ||
      Number(formData.amount) <= 0
    ) {
      newErrors.amount = "Enter a valid amount";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    } else if (formData.date > today()) {
      newErrors.date = "Future dates are not allowed";
    }

    if (type === "expense" && !formData.category) {
      newErrors.category = "Please select a category";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const success = await onSubmit({
      ...formData,
      title: formData.title.trim(),
      amount: Number(formData.amount),
      category: type === "expense" ? formData.category : "",
      transactionType: type,
    });

    if (success) {
      setFormData(initialFormState);
      setErrors({});
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h3>Add New {type === "income" ? "Income" : "Expense"}</h3>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Title</label>

          <input
            id="title"
            type="text"
            name="title"
            placeholder="Enter transaction title"
            value={formData.title}
            onChange={handleChange}
          />

          {errors.title && (
            <span className="error-message">{errors.title}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount (₹)</label>

          <input
            id="amount"
            type="number"
            name="amount"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
          />

          {errors.amount && (
            <span className="error-message">{errors.amount}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date">Transaction Date</label>

          <input
            id="date"
            type="date"
            name="date"
            max={today()}
            value={formData.date}
            onChange={handleChange}
          />

          {errors.date && (
            <span className="error-message">{errors.date}</span>
          )}
        </div>

        {type === "expense" && (
          <div className="form-group">
            <label htmlFor="category">Category</label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select category</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {errors.category && (
              <span className="error-message">
                {errors.category}
              </span>
            )}
          </div>
        )}
      </div>

      <input
        type="hidden"
        name="transactionType"
        value={type}
      />

      <div className="form-actions">
        <button
          type="submit"
          className={`submit-btn ${type}`}
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : `Add ${type === "income" ? "Income" : "Expense"}`}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
