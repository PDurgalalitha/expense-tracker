
import React from "react";
import TransactionCard from "../transactionCard";

const TransactionList = ({ transactions, loading, error }) => {
  if (loading) {
    return (
      <div className="transaction-message">
        Loading transactions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="transaction-message error-message">
        {error}
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="transaction-empty">
        <div className="empty-icon">📋</div>
        <h3>No transactions found</h3>
        <p>
          You haven't recorded any transactions this month.
        </p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {transactions.map((transaction) => (
        <TransactionCard
          key={transaction.id}
          transaction={transaction}
        />
      ))}
    </div>
  );
};

export default TransactionList;
