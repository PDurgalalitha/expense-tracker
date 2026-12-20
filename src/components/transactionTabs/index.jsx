
import React from "react";

const TransactionTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className="transaction-tabs">
      <button
        className={`transaction-tab ${
          activeTab === "income" ? "active income-tab" : ""
        }`}
        onClick={() => onTabChange("income")}
      >
        Income
      </button>

      <button
        className={`transaction-tab ${
          activeTab === "expense" ? "active expense-tab" : ""
        }`}
        onClick={() => onTabChange("expense")}
      >
        Expenses
      </button>
    </div>
  );
};

export default TransactionTabs;
