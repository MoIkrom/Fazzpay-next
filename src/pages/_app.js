import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import "react-modern-drawer/dist/index.css";
import "../styles/globals.css";

import Head from "next/head";
import { PersistGate } from "redux-persist/integration/react";
import { ToastContainer } from "react-toastify";
import store, { persistedStore } from "../redux/store";
import { Provider } from "react-redux";

function MyApp({ Component, pageProps }) {
   return (
      <Provider store={store}>
         <Head>
            <title>FazzPay</title>
            <meta name="description" content="FazzPay is a simple e-wallet to transfer, top up and keep track of your money." />
            <link rel="icon" href="/favicon.ico" />
         </Head>
         <PersistGate loading={null} persistor={persistedStore}>
            <Component {...pageProps} />
         </PersistGate>
         {/* The only toast container in the app, so a message shows once and survives page changes */}
         <ToastContainer position="top-center" autoClose={2500} theme="light" />
      </Provider>
   );
}

export default MyApp;
