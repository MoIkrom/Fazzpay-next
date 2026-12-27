import React from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import TransferSummary from "../../../components/TransferSummary";
import NoTransfer from "../../../components/TransferSummary/NoTransfer";
import authActions from "../../../redux/actions/auth";
import styles from "../../../styles/Confirmation.module.css";

function TransferSuccess() {
  const router = useRouter();
  const dispatch = useDispatch();
  const transfer = useSelector((state) => state.auth.transactions);

  const backToHome = async () => {
    await router.push("/home");
    dispatch(authActions.transactionsDeleteThunk());
  };

  // Going back can lead here while another transfer waits to be sent: that one gets no receipt
  if (transfer.result !== "sent") return <NoTransfer />;

  return (
    <AppLayout title="Transfer Success">
      <Card fill>
        <div className={`${styles.result} ${styles.success}`}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <h1>Transfer Success</h1>
        </div>
        <TransferSummary balanceLeft={transfer.balanceLeft} date={transfer.date} />
        <div className={styles.actions}>
          <Button variant="soft" icon="fa-solid fa-download" onClick={() => window.print()}>
            Download
          </Button>
          <Button onClick={backToHome}>Back to Home</Button>
        </div>
      </Card>
    </AppLayout>
  );
}

export default TransferSuccess;
