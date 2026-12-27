import React from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

import AppLayout from "../../components/layout/AppLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import TransactionList from "../../components/CardTransaction/TransactionList";
import useApi from "../../utils/useApi";
import styles from "../../styles/History.module.css";

const FILTERS = [
  { value: "", label: "All time" },
  { value: "week", label: "Weekly" },
  { value: "month", label: "Monthly" },
  { value: "Year", label: "Yearly" },
];

function History() {
  const router = useRouter();
  const balance = useSelector((state) => state.auth.profile.balance);

  // The page number and filter live in the URL, so a refresh keeps them
  const page = Math.max(1, parseInt(router.query.page) || 1);
  const filter = FILTERS.some(({ value }) => value === router.query.filter) ? router.query.filter : "";

  const filterQuery = filter ? `&filter=${filter}` : "";
  // A new balance means that there is a new transaction to show
  const history = useApi(router.isReady ? `/transaction/history?page=${page}&limit=5&sort${filterQuery}` : null, balance);
  const totalPage = history.data?.pagination?.totalPage || 1;

  const show = (nextPage, nextFilter) => {
    const query = { page: nextPage, limit: 5 };
    if (nextFilter) query.filter = nextFilter;
    router.replace({ pathname: "/history", query }, undefined, { shallow: true });
  };

  return (
    <AppLayout title="Transaction History">
      <Card
        fill
        className={styles.card}
        title="Transaction History"
        action={
          <select className={styles.filter} aria-label="Filter by period" value={filter} onChange={(event) => show(1, event.target.value)}>
            {FILTERS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        }
      >
        <div className={styles.list}>
          <TransactionList history={history} emptyText="No transactions found for this period." />
        </div>
        <div className={styles.pagination}>
          <Button variant="soft" disabled={history.loading || page <= 1} onClick={() => show(page - 1, filter)}>
            Prev
          </Button>
          <p>
            Page {page} of {totalPage}
          </p>
          <Button variant="soft" disabled={history.loading || page >= totalPage} onClick={() => show(page + 1, filter)}>
            Next
          </Button>
        </div>
      </Card>
    </AppLayout>
  );
}

export default History;
