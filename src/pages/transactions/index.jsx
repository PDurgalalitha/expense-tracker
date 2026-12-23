

import { useEffect, useMemo, useState } from "react";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import CallReceivedIcon from '@mui/icons-material/CallReceived';
import { GET, POST} from "../../services/api.js";
import { formatCurrency, getMonthYear, isCurrentMonth, sortTransactions } from "../../utils/helper.js";
import TransactionTabs from "../../components/transactionTabs/index.jsx";
import TransactionForm from "../../components/transactionForm";
import TransactionList from "../../components/transactionList/index.jsx";
import "./index.css";
import { apiUrl } from "../../utils/url.js";
import { CommonButton } from "../../commonComponents/Button/index.jsx";
const userDetails = JSON.parse(localStorage.getItem("userDetails"));



const Transactions = () => {
  const [activeTab, setActiveTab] = useState("income");

  // current = current month, all = all transactions
  const [viewMode, setViewMode] = useState("current");
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Expense filters
  const [categoryFilter, setCategoryFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await GET(apiUrl.transaction);

      const userTransactions = response.data
        .filter(
          (item) => String(item.userId) === userDetails.id
        )
        .map((item) => ({
          ...item,
          transactionType:
            item.transactionType ?? item.tansactionType,
        }));

      setTransactions(userTransactions);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Unable to load transactions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Switch between income and expenses
  const handleTabChange = (type) => {
    setActiveTab(type);
    setViewMode("current");

    setCategoryFilter("");
    setStartDate("");
    setEndDate("");
    setSuccessMessage("");
    setError("");
  };

  // View all income or expenses
  const handleViewAll = (type) => {
    setActiveTab(type);
    setViewMode("all");

    setCategoryFilter("");
    setStartDate("");
    setEndDate("");
    setSuccessMessage("");
    setError("");
  };

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    let result = transactions.filter(
      (transaction) =>
        transaction.transactionType === activeTab
    );

    // Current month or all transactions
    if (viewMode === "current") {
      result = result.filter((transaction) =>
        isCurrentMonth(transaction.date)
      );
    }

    // Category filter (for expenses)
    if (activeTab === "expense" && categoryFilter) {
      result = result.filter(
        (transaction) =>
          transaction.category === categoryFilter
      );
    }

    // Start date filter
    if (startDate) {
      result = result.filter(
        (transaction) =>
          new Date(transaction.date).getTime() >=
          new Date(`${startDate}T00:00:00`).getTime()
      );
    }

    // End date filter
    if (endDate) {
      result = result.filter(
        (transaction) =>
          new Date(transaction.date).getTime() <=
          new Date(`${endDate}T23:59:59.999`).getTime()
      );
    }

    return sortTransactions(result);
  }, [
    transactions,
    activeTab,
    viewMode,
    categoryFilter,
    startDate,
    endDate,
  ]);

  const totalAmount = useMemo(() => {
  const currentMonthTransactions = transactions.filter((transaction) =>
    isCurrentMonth(transaction.date)
  );

  return currentMonthTransactions
    .filter((transaction) => transaction.transactionType === activeTab)
    .reduce(
      (total, transaction) => total + Number(transaction.amount || 0),
      0
    );
    }, [transactions, activeTab]);

  // Available expense categories
  const expenseCategories = useMemo(() => {
    return [
      ...new Set(
        transactions
          .filter(
            (transaction) =>
              transaction.transactionType === "expense" &&
              transaction.category
          )
          .map((transaction) => transaction.category)
      ),
    ].sort();
  }, [transactions]);
  console.log("Expense Categories", expenseCategories)
  // Add transaction
  const handleAddTransaction = async (formData) => {
    try {
      setSubmitting(true);
      setError("");
      setSuccessMessage("");

      const transactionDate = new Date(
        `${formData.date}T12:00:00`
      );

      const payload = {
        title: formData.title,
        amount: String(formData.amount),
        date: transactionDate.toISOString(),
        category: activeTab === "expense"
          ? formData.category
          : "",
        transactionType: activeTab,
        userId: userDetails.id,
        createdAt: new Date().toISOString(),
      };

      const response = await POST(apiUrl.transaction, payload);

      const newTransaction = {
        ...response.data,
        transactionType:
          response.data.transactionType ??
          response.data.tansactionType ??
          activeTab,
      };

      setTransactions((prev) => [
        ...prev,
        newTransaction,
      ]);

      // Display success message
      const monthYear = getMonthYear(transactionDate);

      setSuccessMessage(
        `${formData.title} added in the ${monthYear}`
      );

      // Show the newly added transaction in the current month
      setViewMode(
        isCurrentMonth(transactionDate) ? "current" : "all"
      );

      return true;

    } catch (err) {
      console.error("Add transaction error:", err);

      setError("Unable to add transaction. Please try again.");

      return false;

    } finally {
      setSubmitting(false);
    }
  };

  const currentMonth = getMonthYear(new Date());

  return (
    <div className="transactions-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Transactions</h1>
          <p>Manage and track your income and expenses.</p>
        </div>
      </div>

      {/* Income / Expenses tabs */}
      <TransactionTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      {/* Success notification */}
      {successMessage && (
        <div className="success-message" role="status">
          
          {successMessage}
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setSuccessMessage("")}
          >
            ×
          </button>
        </div>
      )}

      {/* Total summary */}
      <div className={`total-card ${activeTab}`}>
        <div>
          <p>
            Total {activeTab === "income" ? "Income" : "Expenses"}
          </p>

          <h2>{formatCurrency(totalAmount)}</h2>

          <span>{currentMonth}</span>

        </div>
        <div className="total-icon">
          {activeTab === "income" ? <ArrowOutwardIcon/> : <CallReceivedIcon/>}
        </div>
       
      </div>

      {/* Add transaction form */}
      <TransactionForm
        type={activeTab}
        onSubmit={handleAddTransaction}
        loading={submitting}
      />

      {/* Transaction history */}
      <section className="transaction-history">

        <div className="section-heading">
          <div>
            <h2>
              {activeTab === "income"
                ? "Income History"
                : "Expense History"}
            </h2>

            <p>
              {viewMode === "current"
                ? `Transactions for ${currentMonth}`
                : "All transactions, newest first"}
            </p>
          </div>

          <span>
            {filteredTransactions.length} transactions
          </span>
        </div>

        {/* View all links */}
        <div className="view-all-links">
          <CommonButton
            variant={'text'}
            color = '#6A795D'
            size = 'medium'
            loading = {false}
            disabled = {false}
            fullWidth = {false}
            type = 'button'
            className={activeTab === "income" && viewMode === "all"
              ? "view-all-link active"
              : "view-all-link"}
            onClick={() => handleViewAll("income")}
        > View all incomes
        </CommonButton>
        <CommonButton
            variant={'text'}
            color = '#6A795D'
            size = 'medium'
            loading = {false}
            disabled = {false}
            fullWidth = {false}
            type = 'button'
            className={activeTab === "expense" && viewMode === "all"
              ? "view-all-link active"
              : "view-all-link"}
            onClick={() => handleViewAll("expense")}
        > View all expenses
        </CommonButton>
        
        </div>

        {/* Expense filters - only when viewing all expenses */}
        {activeTab === "expense" && viewMode === "all" && (
          <div className="expense-filters">

            <div className="filter-group">
              <label htmlFor="categoryFilter">Category</label>

              <select
                id="categoryFilter"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value)
                }
              >
                <option value="">All Categories</option>

                {expenseCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="startDate">From Date</label>

              <input
                id="startDate"
                type="date"
                max={endDate || undefined}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="endDate">To Date</label>

              <input
                id="endDate"
                type="date"
                min={startDate || undefined}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="clear-filters-btn"
              onClick={() => {
                setCategoryFilter("");
                setStartDate("");
                setEndDate("");
              }}
            >
              Clear Filters
            </button>

          </div>
        )}

        {/* Display filtered total */}
        {activeTab === "expense" && viewMode === "all" && (
          <div className="filtered-total">
            <div>
              <span>Filtered Expense Total</span>
              <h3>{formatCurrency(totalAmount)}</h3>
            </div>

            <span>
              {filteredTransactions.length} matching transactions
            </span>
          </div>
        )}

        <TransactionList
          transactions={filteredTransactions}
          loading={loading}
          error={error}
        />

      </section>
    </div>
  );
};

export default Transactions;
