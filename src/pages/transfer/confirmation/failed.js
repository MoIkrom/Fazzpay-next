import React from "react";
import Link from "next/link";
import { useSelector } from "react-redux";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import { buttonClass } from "../../../components/ui/Button";
import TransferSummary from "../../../components/TransferSummary";
import NoTransfer from "../../../components/TransferSummary/NoTransfer";
import styles from "../../../styles/Confirmation.module.css";

function TransferFailed() {
  const transfer = useSelector((state) => state.auth.transactions);
  const balance = useSelector((state) => state.auth.profile.balance);
  const reason = useSelector((state) => state.auth.error);

  if (!transfer.receiverId) return <NoTransfer />;

  return (
    <AppLayout title="Transfer Failed">
      <Card fill>
        <div className={`${styles.result} ${styles.failed}`}>
          <i className="fa-solid fa-circle-xmark" aria-hidden="true" />
          <h1>Transfer Failed</h1>
          <p>{reason || "We can’t transfer your money at the moment. Check your internet connection and your transaction history, then try again."}</p>
        </div>
        <TransferSummary balanceLeft={balance} />
        <div className={styles.actions}>
          <Link href="/history" className={buttonClass("soft")}>
            Transaction history
          </Link>
          <Link href="/transfer/confirmation" className={buttonClass("primary")}>
            Try again
          </Link>
        </div>
      </Card>
    </AppLayout>
  );
}

export default TransferFailed;
