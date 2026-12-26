import React, { useEffect, useState } from "react";
import Link from "next/link";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";

import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import authActions from "../../../redux/actions/auth";
import api from "../../../utils/axios";
import { errorMessage } from "../../../utils/format";
import css from "../../../styles/Personalinfo.module.css";

function PersonalInformation() {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.auth.profile);

  // The names being edited, or null while the page is read-only
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    dispatch(authActions.userThunk(Cookies.get("id")));
  }, [dispatch]);

  const startEdit = () => setDraft({ firstName: profile.firstname || "", lastName: profile.lastname || "" });

  const handleChange = (event) => setDraft({ ...draft, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!draft.firstName.trim() || !draft.lastName.trim()) return toast.error("Data cannot be empty");
    const id = Cookies.get("id");
    setSaving(true);
    try {
      const res = await api.patch(`/user/profile/${id}`, draft);
      toast.success(res.data.msg);
      await dispatch(authActions.userThunk(id));
      setDraft(null);
    } catch (err) {
      toast.error(errorMessage(err));
    }
    setSaving(false);
  };

  const nameRow = (label, name, savedValue) => (
    <div className={css.row}>
      {draft ? (
        <>
          <label htmlFor={name}>{label}</label>
          <input id={name} name={name} type="text" value={draft[name]} onChange={handleChange} />
        </>
      ) : (
        <>
          <span>{label}</span>
          <p>{savedValue || "-"}</p>
        </>
      )}
    </div>
  );

  return (
    <AppLayout title="Personal Information">
      <Card
        fill
        title="Personal Information"
        description="We got your personal information from the sign up process. If you want to make changes on your information, contact our support."
        action={
          draft ? null : (
            <Button variant="soft" onClick={startEdit}>
              Edit
            </Button>
          )
        }
      >
        <form className={css.rows} onSubmit={handleSubmit} noValidate>
          {nameRow("First Name", "firstName", profile.firstname)}
          {nameRow("Last Name", "lastName", profile.lastname)}
          <div className={css.row}>
            <span>Verified E-mail</span>
            <p className={css.fixed}>{profile.email || "-"}</p>
          </div>
          <div className={`${css.row} ${css.with_action}`}>
            <div>
              <span>Phone Number</span>
              <p>{profile.number || "Phone number empty"}</p>
            </div>
            <Link href="/profile/changephonenumber" className={css.manage}>
              Manage
            </Link>
          </div>
          {draft ? (
            <div className={css.actions}>
              <Button variant="soft" disabled={saving} onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button type="submit" loading={saving}>
                Save
              </Button>
            </div>
          ) : null}
        </form>
      </Card>
    </AppLayout>
  );
}

export default PersonalInformation;
