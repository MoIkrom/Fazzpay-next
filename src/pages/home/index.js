import React, { useEffect, useState } from "react";
import Link from "next/link";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";

import AppLayout from "../../components/layout/AppLayout";
import Card from "../../components/ui/Card";
import Button, { buttonClass } from "../../components/ui/Button";
import TransactionList from "../../components/CardTransaction/TransactionList";
import TopUpModal from "../../components/modals/TopUpModal";
import WeekChart from "../../components/WeekChart";
import authActions from "../../redux/actions/auth";
import useApi from "../../utils/useApi";
import { rupiah } from "../../utils/format";
import styles from "../../styles/Rumah.module.css";

function Home() {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.auth.profile);
  const [topUpOpen, setTopUpOpen] = useState(false);
  // Read once: logging out removes the cookie while this page is still open
  const [id] = useState(() => Cookies.get("id"));

  const history = useApi("/transaction/history?page=1&limit=4&");
  const dashboard = useApi(`/dashboard/${id}`);
  const { reload: reloadHistory } = history;
  const { reload: reloadDashboard } = dashboard;

  useEffect(() => {
    const loadProfile = () => dispatch(authActions.userThunk(id));
    // Paying for a top up happens in another tab: show the new balance when the user comes back
    const refresh = () => {
      loadProfile();
      reloadHistory();
      reloadDashboard();
    };
    loadProfile();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [dispatch, id, reloadHistory, reloadDashboard]);

  return (
    <AppLayout title="Dashboard">
      <h1 className="visually-hidden">Dashboard</h1>

      <section className={styles.balance}>
        <div>
          <p className={styles.balanceLabel}>Balance</p>
          {/* The name is empty until the account has loaded once: don't show that as a zero balance */}
          <p className={styles.balanceValue}>{profile.firstname === null ? "IDR -" : rupiah(profile.balance)}</p>
          <p className={styles.balancePhone}>{profile.number || "Please manage your phone number"}</p>
        </div>
        <div className={styles.actions}>
          <Link href="/transfer" className={buttonClass("glass")}>
            <i className="bi bi-arrow-up" aria-hidden="true" />
            Transfer
          </Link>
          <Button variant="glass" icon="bi bi-plus-lg" onClick={() => setTopUpOpen(true)}>
            Top Up
          </Button>
        </div>
      </section>

      <div className={styles.columns}>
        <Card>
          <WeekChart dashboard={dashboard} />
        </Card>

        <Card
          title="Transaction History"
          titleAs="h2"
          action={
            <Link href="/history" className={styles.seeAll}>
              See all
            </Link>
          }
        >
          <TransactionList history={history} emptyText="You have no transactions yet." />
        </Card>
      </div>

      <TopUpModal show={topUpOpen} onHide={() => setTopUpOpen(false)} />
    </AppLayout>
  );
}

export default Home;
