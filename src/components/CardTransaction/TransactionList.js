import React from "react";

import CardTransaction from "./index";
import StatusMessage from "../ui/StatusMessage";
import styles from "./CardTransaction.module.css";

// `history` is the result of useApi() on /transaction/history
function TransactionList({ history, emptyText }) {
  if (history.loading) return <StatusMessage type="loading" />;
  if (history.error)
    return (
      <StatusMessage type="error" onRetry={history.retry}>
        {history.error}
      </StatusMessage>
    );

  const transactions = history.data.data || [];
  if (transactions.length === 0) return <StatusMessage type="empty">{emptyText}</StatusMessage>;

  return (
    <ul className={styles.list}>
      {transactions.map((item) => (
        <CardTransaction key={item.id} image={item.image} name={item.fullName} type={item.type} amount={item.amount} />
      ))}
    </ul>
  );
}

export default TransactionList;
