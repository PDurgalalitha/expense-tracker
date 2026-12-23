// Get today's date in YYYY-MM-DD format
export const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// Format date for display
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

// Format amount in INR
export const formatAmount = (amount) => {
  return Number(amount).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  });
};


export const getTransactionType = (transaction) =>
  String(
    transaction.transactionType ?? transaction.tansactionType ?? ""
  ).toLowerCase();

export const getAmount = (transaction) => {
  const amount = Number(transaction.amount);
  return Number.isFinite(amount) ? amount : 0;
};

export const getTransactionDate = (transaction) => {
  const date = new Date(transaction.date);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const isValidBudget = (user) => {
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



export const getYearlyBarData = (transactions, year) => {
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

export const getCategoryExpenseData = (transactions, year, month = null) => {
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


export const formatCurrency = (amount) => {
  return Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
};

export const getMonthYear = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

export const isCurrentMonth = (date) => {
  const transactionDate = new Date(date);
  const today = new Date();

  return (
    transactionDate.getMonth() === today.getMonth() &&
    transactionDate.getFullYear() === today.getFullYear()
  );
};

export const sortTransactions = (transactions) => {
  return [...transactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
};