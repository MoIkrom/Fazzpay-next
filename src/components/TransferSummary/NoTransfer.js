import React from "react";
import Link from "next/link";

import AppLayout from "../layout/AppLayout";
import Card from "../ui/Card";
import StatusMessage from "../ui/StatusMessage";
import { buttonClass } from "../ui/Button";

// Shown when a transfer page is opened directly, without choosing a receiver first
function NoTransfer() {
  return (
    <AppLayout title="Transfer">
      <Card title="Transfer" fill>
        <StatusMessage type="empty">
          <p>There is no transfer in progress. Choose who you want to send money to first.</p>
          <Link href="/transfer" className={buttonClass("primary", "mt-4")}>
            Choose a receiver
          </Link>
        </StatusMessage>
      </Card>
    </AppLayout>
  );
}

export default NoTransfer;
