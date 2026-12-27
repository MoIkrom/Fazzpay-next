import React from "react";
import Link from "next/link";

import AppLayout from "../layout/AppLayout";
import Card from "../ui/Card";
import StatusMessage from "../ui/StatusMessage";
import { buttonClass } from "../ui/Button";

// Shown when a transfer page is opened without a transfer that belongs there: directly, or by going back
function NoTransfer() {
  return (
    <AppLayout title="Transfer">
      <Card title="Transfer" fill>
        <StatusMessage type="empty">
          <p>There is no transfer to show here. Choose a receiver to start one, or look up earlier transfers in your history.</p>
          <div className="d-grid gap-3 mt-4">
            <Link href="/history" className={buttonClass("soft")}>
              Transaction history
            </Link>
            <Link href="/transfer" className={buttonClass("primary")}>
              Choose a receiver
            </Link>
          </div>
        </StatusMessage>
      </Card>
    </AppLayout>
  );
}

export default NoTransfer;
