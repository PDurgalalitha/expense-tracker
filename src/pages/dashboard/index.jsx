import { useEffect, useMemo, useState } from "react";
import { GET } from "../../services/api.js"

import StatCard from "../../components/staticCard";
import IncomeExpenseBarChart from "../../components/barchart";
import CategoryExpensePieChart from "../../components/pieChart";

import "./index.css";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount || 0);

const getTransactionType = (transaction) =>
  String(
    transaction.transactionType ?? transaction.tansactionType ?? ""
  ).toLowerCase();

const getAmount = (transaction) => {
  const amount = Number(transaction.amount);
  return Number.isFinite(amount) ? amount : 0;
};

const getTransactionDate = (transaction) => {
  const date = new Date(transaction.date);
  return Number.isNaN(date.getTime()) ? null : date;
};

const isValidBudget = (user) => {
  const fields = [
    user?.savingsPercentage,
    user?.expensePercentage,
    user?.others,
  ];

  const allSet = fields.every(
    (value) =>
      value !== undefined &&
      value !== null &&
      String(value).trim() !== "" &&
      Number.isFinite(Number(value)) &&
      Number(value) >= 0 &&
      Number(value) <= 100
  );

  if (!allSet) return false;

  const total = fields.reduce(
    (sum, value) => sum + Number(value),
    0
  );

  return total === 100;
};

const getMonthlyBarData = (transactions, year, month) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const categories = Array.from(
    { length: daysInMonth },
    (_, index) => String(index + 1)
  );

  const incomeData = Array(daysInMonth).fill(0);
  const expenseData = Array(daysInMonth).fill(0);

  transactions.forEach((transaction) => {
    const date = getTransactionDate(transaction);

    if (
      !date ||
      date.getFullYear() !== year ||
      date.getMonth() !== month
    ) {
      return;
    }

    const dayIndex = date.getDate() - 1;
    const amount = getAmount(transaction);
    const type = getTransactionType(transaction);

    if (type === "income") {
      incomeData[dayIndex] += amount;
    } else if (type === "expense") {
      expenseData[dayIndex] += amount;
    }
  });

  return { categories, incomeData, expenseData };
};

const getYearlyBarData = (transactions, year) => {
  const categories = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const incomeData = Array(12).fill(0);
  const expenseData = Array(12).fill(0);

  transactions.forEach((transaction) => {
    const date = getTransactionDate(transaction);

    if (!date || date.getFullYear() !== year) return;

    const monthIndex = date.getMonth();
    const amount = getAmount(transaction);
    const type = getTransactionType(transaction);

    if (type === "income") {
      incomeData[monthIndex] += amount;
    } else if (type === "expense") {
      expenseData[monthIndex] += amount;
    }
  });

  return { categories, incomeData, expenseData };
};

const getCategoryExpenseData = (transactions, year, month = null) => {
  const categoryTotals = {};

  transactions.forEach((transaction) => {
    const date = getTransactionDate(transaction);

    if (!date || date.getFullYear() !== year) return;

    if (month !== null && date.getMonth() !== month) return;

    if (getTransactionType(transaction) !== "expense") return;

    const category = transaction.category?.trim() || "Uncategorized";

    categoryTotals[category] =
      (categoryTotals[category] || 0) + getAmount(transaction);
  });

  return Object.entries(categoryTotals)
    .map(([category, amount], index) => ({
      id: index,
      label: category,
      value: amount,
    }))
    .filter((item) => item.value > 0);
};

const Dashboard = ({ onNavigateToProfile }) => {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const storedUser = localStorage.getItem("userDetails");

        if (!storedUser) {
          setError("User details not found. Please log in again.");
          return;
        }

        const parsedUser = JSON.parse(storedUser);

        if (!parsedUser?.id) {
          setError("User ID not found. Please log in again.");
          return;
        }

        // Fetch the latest user details from the API.
        const userResponse = await GET(`/users/${parsedUser.id}`);
        const currentUser = userResponse.data;

        setUser(currentUser);

        // Stop here if budget percentages are missing or invalid.
        if (!isValidBudget(currentUser)) {
          return;
        }

        // Fetch transactions only after budget configuration is valid.
        const transactionResponse = await GET("/transactions");

        const userTransactions = transactionResponse.data.filter(
          (transaction) =>
            String(transaction.userId) === String(currentUser.id)
        );

        setTransactions(userTransactions);
      } catch (err) {
        console.error("Dashboard API error:", err);

        setError(
          "Unable to load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const monthlyTransactions = useMemo(
    () =>
      transactions.filter((transaction) => {
        const date = getTransactionDate(transaction);

        return (
          date &&
          date.getFullYear() === currentYear &&
          date.getMonth() === currentMonth
        );
      }),
    [transactions, currentYear, currentMonth]
  );

  const yearlyTransactions = useMemo(
    () =>
      transactions.filter((transaction) => {
        const date = getTransactionDate(transaction);
        return date && date.getFullYear() === currentYear;
      }),
    [transactions, currentYear]
  );

  const monthlySummary = useMemo(() => {
    const income = monthlyTransactions
      .filter((item) => getTransactionType(item) === "income")
      .reduce((sum, item) => sum + getAmount(item), 0);

    const expense = monthlyTransactions
      .filter((item) => getTransactionType(item) === "expense")
      .reduce((sum, item) => sum + getAmount(item), 0);

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [monthlyTransactions]);

  const yearlySummary = useMemo(() => {
    const income = yearlyTransactions
      .filter((item) => getTransactionType(item) === "income")
      .reduce((sum, item) => sum + getAmount(item), 0);

    const expense = yearlyTransactions
      .filter((item) => getTransactionType(item) === "expense")
      .reduce((sum, item) => sum + getAmount(item), 0);

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [yearlyTransactions]);

  const monthlyBarData = useMemo(
    () => getMonthlyBarData(transactions, currentYear, currentMonth),
    [transactions, currentYear, currentMonth]
  );

  const yearlyBarData = useMemo(
    () => getYearlyBarData(transactions, currentYear),
    [transactions, currentYear]
  );

  const monthlyCategoryData = useMemo(
    () => getCategoryExpenseData(transactions, currentYear, currentMonth),
    [transactions, currentYear, currentMonth]
  );

  const yearlyCategoryData = useMemo(
    () => getCategoryExpenseData(transactions, currentYear),
    [transactions, currentYear]
  );

  if (loading) {
    return (
      <div className="dashboard-status">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-status dashboard-error">
        {error}
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (!isValidBudget(user)) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Welcome, {user.firstName}!</h2>
          <p>Here is your personal expense overview.</p>
        </div>

        <div className="dashboard-warning">
          <h3>Complete Your Budget Configuration</h3>

          <p>
            Your savings, expense, and others percentages are
            either missing or invalid. Please update your profile
            before viewing your dashboard statistics.
          </p>

          <div className="budget-current-values">
            <p>
              Savings: {user.savingsPercentage ?? "Not set"}%
            </p>
            <p>
              Expenses: {user.expensePercentage ?? "Not set"}%
            </p>
            <p>
              Others: {user.others ?? "Not set"}%
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateToProfile}
            disabled={!onNavigateToProfile}
          >
            Update Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Welcome, {user.firstName}!</h2>
        <p>Here is your personal expense overview.</p>
      </div>


       {/* Budget allocation */}
      <section className="dashboard-section">
        <h3>Budget Allocation</h3>

        <div className="budget-allocation">
          <div>
            <span>Savings</span>
            <strong>{user.savingsPercentage}%</strong>
          </div>

          <div>
            <span>Expenses</span>
            <strong>{user.expensePercentage}%</strong>
          </div>

          <div>
            <span>Others</span>
            <strong>{user.others}%</strong>
          </div>
        </div>
      </section>

      {/* Income vs expense charts */}
      <section className="dashboard-section">
        <h3>Income vs Expenses</h3>

        
          

          <IncomeExpenseBarChart
            title={`Yearly Income vs Expenses (${currentYear})`}
            categories={yearlyBarData.categories}
            incomeData={yearlyBarData.incomeData}
            expenseData={yearlyBarData.expenseData}
          />
      </section>

      {/* Category-wise expense charts */}
      <section className="dashboard-section">
        <h3>Category-wise Expenses</h3>

          <CategoryExpensePieChart
            title="Monthly Expenses by Category"
            data={monthlyCategoryData}
          />

         
      </section>

     
    </div>
  );
};

export default Dashboard;