import { PieChart } from "@mui/x-charts/PieChart";

const CategoryExpensePieChart = ({ title, data }) => {
  const hasData = data.some((item) => item.value > 0);

  return (
    <div className="dashboard-chart-card">
      <h3>{title}</h3>

      {!hasData ? (
        <div className="chart-empty">
          No expense transactions found.
        </div>
      ) : (
        <PieChart
          height={320}
          series={[
            {
              data,
              innerRadius: 45,
              outerRadius: 110,
              paddingAngle: 2,
              cornerRadius: 4,
              arcLabel: "value",
              arcLabelMinAngle: 15,
              valueFormatter: (item) =>
                `₹${Number(item.value).toLocaleString("en-IN")}`,
            },
          ]}
          slotProps={{
            legend: {
              direction: "horizontal",
              position: {
                vertical: "bottom",
                horizontal: "center",
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default CategoryExpensePieChart;