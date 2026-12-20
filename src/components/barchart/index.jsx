import { BarChart } from "@mui/x-charts/BarChart";

const IncomeExpenseBarChart = ({
  title,
  categories,
  incomeData,
  expenseData,
}) => {
  const hasData = [...incomeData, ...expenseData].some(
    (amount) => amount > 0
  );

  return (
    <div className="dashboard-chart-card">
      <h3>{title}</h3>

      {!hasData ? (
        <div className="chart-empty">
          No income or expense transactions found.
        </div>
      ) : (
        <BarChart
          height={320}
          xAxis={[
            {
              scaleType: "band",
              data: categories,
              label: "Period",
            },
          ]}
          yAxis={[
            {
              valueFormatter: (value) =>
                `₹${Number(value).toLocaleString("en-IN")}`,
            },
          ]}
          series={[
            {
              data: incomeData,
              label: "Income",
              valueFormatter: (value) =>
                `₹${Number(value).toLocaleString("en-IN")}`,
            },
            {
              data: expenseData,
              label: "Expenses",
              valueFormatter: (value) =>
                `₹${Number(value).toLocaleString("en-IN")}`,
            },
          ]}
          margin={{ left: 75, right: 20, top: 30, bottom: 55 }}
          grid={{ horizontal: true }}
          borderRadius={5}
        />
      )}
    </div>
  );
};

export default IncomeExpenseBarChart;