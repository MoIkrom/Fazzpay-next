import React, { useState } from "react";
import { useSelector } from "react-redux";

import ProfileTransfer from "../card_profile_transfer/ProfileTransfer";
import StatusMessage from "../ui/StatusMessage";
import useApi from "../../utils/useApi";
import { formatDateTime, rupiah } from "../../utils/format";
import styles from "./TransferSummary.module.css";

// Receiver and details of the transfer in progress, for the confirmation, success and failed pages.
// Leave out `balanceLeft` when nobody knows it.
function TransferSummary({ balanceLeft, date }) {
  const transfer = useSelector((state) => state.auth.transactions);
  const receiver = useApi(`/user/profile/${transfer.receiverId}`);
  const [now] = useState(() => new Date());

  const details = [
    ["Amount", rupiah(transfer.amount)],
    ...(balanceLeft === undefined ? [] : [["Balance Left", rupiah(balanceLeft)]]),
    ["Date & Time", formatDateTime(date ? new Date(date) : now)],
    ["Notes", transfer.notes || "-"],
  ];

  return (
    <>
      <h2 className={styles.heading}>Transfer To</h2>
      {receiver.loading ? <StatusMessage type="loading" /> : null}
      {receiver.error ? (
        <StatusMessage type="error" onRetry={receiver.retry}>
          {receiver.error}
        </StatusMessage>
      ) : null}
      {!receiver.loading && receiver.data ? <ProfileTransfer user={receiver.data.data} /> : null}

      <h2 className={styles.heading}>Details</h2>
      <dl className={styles.details}>
        {details.map(([label, value]) => (
          <div key={label} className={styles.detail}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default TransferSummary;
