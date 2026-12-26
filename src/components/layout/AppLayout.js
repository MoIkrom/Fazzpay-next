import React, { useState } from "react";
import Head from "next/head";

import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Sidebar from "../sidebar/Sidebar";
import Drawer from "../drawer/Drawer";
import TopUpModal from "../modals/TopUpModal";
import LogoutModal from "../modals/LogoutModal";
import styles from "./AppLayout.module.css";

// Frame of every page behind the login: header, sidebar (a drawer below 992px), content and footer
function AppLayout({ title, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState("");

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
