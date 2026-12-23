
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import CallReceivedIcon from '@mui/icons-material/CallReceived';

const TransactionCard = ({ transaction }) => {
  const isIncome =
    transaction.transactionType === "income";

  const formattedDate = new Date(
    transaction.date
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="transaction-card">
      <div className="transaction-info">
        <div className={`transaction-icon ${isIncome ? "income" : "expense"}`}>
          {isIncome ? <ArrowOutwardIcon/> : <CallReceivedIcon/>}
        </div>

        <div>
          <h4>{transaction.title}</h4>

          <p>
            {transaction.category || "Income"} · {formattedDate}
          </p>
        </div>
      </div>

      <div className="transaction-amount">
        <span className={isIncome ? "income-text" : "expense-text"}>
          {isIncome ? "+" : "-"}
          {Number(transaction.amount).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
          })}
        </span>
      </div>
    </div>
  );
};

export default TransactionCard;
