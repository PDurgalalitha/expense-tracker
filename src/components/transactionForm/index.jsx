
import { useState } from "react";
import { validateField } from "../../utils/formValidation";
import { CommonButton } from "../../commonComponents/Button";
export const today = () => {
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


  const handleOnBlur = (e)=>{
    const {name, value} = e.target
    console.log(name, value,'handleonblurr')
     const errorMsg = validateField(name, value);
    if (!errorMsg) {
        setErrors((prev) => {
        const { [name]: _, ...rest } = prev; 
        return rest;
        });
        return; 
    }
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));

  }
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!(Object.keys(errors).length === 0)) return;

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
    <form className="transaction-form">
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
            onBlur={handleOnBlur}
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
            onBlur={handleOnBlur}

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
            onBlur={handleOnBlur}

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
            onBlur={handleOnBlur}
              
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

        <CommonButton
          color = '#fff'
          size = 'medium'
          loading = {loading}
          disabled = {loading}
          fullWidth = {false}
          type = 'submit'
          className={`submit-btn ${type}`}
          onClick={handleSubmit}
      > 
          Add {type === "income" ? "Income" : "Expense"}
      </CommonButton>
        
      </div>
    </form>
  );
};

export default TransactionForm;
