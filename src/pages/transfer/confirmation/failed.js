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

  const refused = transfer.result === "refused";
  // Going back can lead here after another transfer was started or sent
  if (!refused && transfer.result !== "unanswered") return <NoTransfer />;

  const title = refused ? "Transfer Failed" : "Transfer Not Confirmed";

  return (
    <AppLayout title={title}>
      <Card fill>
        <div className={`${styles.result} ${styles.failed}`}>
          <i className={`fa-solid ${refused ? "fa-circle-xmark" : "fa-circle-question"}`} aria-hidden="true" />
          <h1>{title}</h1>
          <p>
            {refused
              ? reason
              : "We got no answer, so we don’t know yet if your money was sent. Press Try again to find out: you won’t pay twice. Don’t enter this transfer again yourself, because that would be a new payment."}
          </p>
        </div>
        <TransferSummary balanceLeft={balance} />
        <div className={styles.actions}>
          <Link href="/history" className={buttonClass("soft")}>
            Transaction history
          </Link>
          <Link href="/transfer/confirmation" replace className={buttonClass("primary")}>
            Try again
          </Link>
        </div>
      </Card>
    </AppLayout>
  );
}

export default TransferFailed;
