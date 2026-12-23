import { useEffect, useMemo, useState } from "react";
import { GET } from "../../services/api.js"

import IncomeExpenseBarChart from "../../components/barchart";
import CategoryExpensePieChart from "../../components/pieChart";
import { getCategoryExpenseData, getYearlyBarData, isValidBudget } from "../../utils/helper.js";
import "./index.css";
import { apiUrl } from "../../utils/url.js";



const currentUser = JSON.parse(localStorage.getItem("userDetails"));

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        // Stop here if budget percentages are missing or invalid.
        if (!isValidBudget(currentUser)) {
          return;
        }
        // Fetch transactions only after budget configuration is valid.
        const transactionResponse = await GET(apiUrl.transaction);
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

  const yearlyBarData = useMemo(
    () => getYearlyBarData(transactions, currentYear),
    [transactions, currentYear]
  );

  const monthlyCategoryData = useMemo(
    () => getCategoryExpenseData(transactions, currentYear, currentMonth),
    [transactions, currentYear, currentMonth]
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

  if (!currentUser) {
    return null;
  }

  if (!isValidBudget(currentUser)) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Welcome, {currentUser.firstName}!</h2>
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
              Savings: {currentUser.savingsPercentage ?? "Not set"}%
            </p>
            <p>
              Expenses: {currentUser.expensePercentage ?? "Not set"}%
            </p>
            <p>
              Others: {currentUser.others ?? "Not set"}%
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Welcome, {currentUser.firstName}!</h2>
        <p>Here is your personal expense overview.</p>
      </div>


       {/* Budget allocation */}
      <section className="dashboard-section">
        <h3>Budget Allocation</h3>

        <div className="budget-allocation">
          <div>
            <span>Savings</span>
            <strong>{currentUser.savingsPercentage}%</strong>
          </div>

          <div>
            <span>Expenses</span>
            <strong>{currentUser.expensePercentage}%</strong>
          </div>

          <div>
            <span>Others</span>
            <strong>{currentUser.others}%</strong>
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