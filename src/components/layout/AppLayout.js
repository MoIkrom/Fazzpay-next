import React, { useCallback, useEffect, useState } from "react";
import Head from "next/head";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";

import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Sidebar from "../sidebar/Sidebar";
import Drawer from "../drawer/Drawer";
import TopUpModal from "../modals/TopUpModal";
import LogoutModal from "../modals/LogoutModal";
import authActions from "../../redux/actions/auth";
import useOnReturn from "../../utils/useOnReturn";
import styles from "./AppLayout.module.css";

// Frame of every page behind the login: header, sidebar (a drawer below 992px), content and footer
function AppLayout({ title, children }) {
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState("");
  // Whose account this page shows
  const [owner] = useState(() => Cookies.get("id"));

  // Every page starts with the current name, photo and balance
  const loadAccount = useCallback(() => {
    // Someone logged out or logged in as another user in a different tab: start this page again
    if (Cookies.get("id") !== owner) return window.location.reload();
    dispatch(authActions.userThunk(owner));
  }, [dispatch, owner]);
  useEffect(() => {
    loadAccount();
  }, [loadAccount]);
  useOnReturn(loadAccount);

  const openModal = (name) => {
    setMenuOpen(false);
    setModal(name);
  };

  const navigation = <Sidebar onNavigate={() => setMenuOpen(false)} onTopUp={() => openModal("topup")} onLogout={() => openModal("logout")} />;

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${title} | FazzPay`}</title>
      </Head>
      <Header onMenu={() => setMenuOpen(true)} />
      <div className={styles.body}>
        <aside className={styles.sidebar}>{navigation}</aside>
        <main className={styles.content}>{children}</main>
      </div>
      <Footer />

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)}>
        {navigation}
      </Drawer>
      <TopUpModal show={modal === "topup"} onHide={() => setModal("")} />
      <LogoutModal show={modal === "logout"} onHide={() => setModal("")} />
    </div>
  );
}

export default AppLayout;
