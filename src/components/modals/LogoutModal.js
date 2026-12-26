import React from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

import AppModal from "./AppModal";
import Button from "../ui/Button";
import authActions from "../../redux/actions/auth";
import styles from "./Modals.module.css";

function LogoutModal({ show, onHide }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(authActions.logoutThunk(Cookies.get("token")));
    Cookies.remove("id");
    Cookies.remove("token");
    toast.success("Logout Success");
    router.push("/");
  };

  return (
    <AppModal title="Logout" show={show} onHide={onHide}>
      <p className={styles.text}>Are you sure you want to log out?</p>
      <div className={styles.actions}>
        <Button variant="soft" onClick={onHide}>
          No
        </Button>
        <Button variant="danger" onClick={handleLogout}>
          Yes, log out
        </Button>
      </div>
    </AppModal>
  );
}

export default LogoutModal;
