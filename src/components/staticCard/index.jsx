const StatCard = ({ title, amount, description, type }) => {
  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount || 0);

  return (
    <div className={`stat-card ${type || ""}`}>
      <p className="stat-card-title">{title}</p>
      <h2>{formattedAmount}</h2>
      {description && (
        <p className="stat-card-description">{description}</p>
      )}
    </div>
  );
};

export default StatCard;