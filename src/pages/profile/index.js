import React, { useState } from "react";
import Link from "next/link";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";

import AppLayout from "../../components/layout/AppLayout";
import Card from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import PhotoEditor from "../../components/PhotoEditor";
import LogoutModal from "../../components/modals/LogoutModal";
import authActions from "../../redux/actions/auth";
import api from "../../utils/axios";
import { errorMessage, fullName } from "../../utils/format";
import { readPhoto } from "../../utils/readPhoto";
import css from "../../styles/Profile.module.css";

const LINKS = [
  { label: "Personal Information", href: "/profile/personalinfo" },
  { label: "Change Password", href: "/profile/changepassword" },
  { label: "Change PIN", href: "/profile/changepin" },
];

function Profile() {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.auth.profile);

  // The newly chosen photo, until it is saved or cancelled
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const choosePhoto = async (event) => {
    const input = event.target;
    try {
      if (input.files[0]) setPhoto(await readPhoto(input.files[0]));
    } catch {
      toast.error("We can't read this photo. Please use a JPG, PNG or WebP picture.");
    }
    // Lets the same file be chosen again after a cancel
    input.value = "";
  };

  const savePhoto = async (image) => {
    const id = Cookies.get("id");
    const formData = new FormData();
    formData.append("image", image);
    setSaving(true);
    try {
      const res = await api.patch(`/user/image/${id}`, formData);
      toast.success(res.data.msg);
      await dispatch(authActions.userThunk(id));
      setPhoto(null);
    } catch (err) {
      toast.error(errorMessage(err));
    }
    setSaving(false);
  };

  return (
    <AppLayout title="Profile">
      <Card fill className={css.card}>
        {photo ? (
          <PhotoEditor photo={photo} saving={saving} onSave={savePhoto} onCancel={() => setPhoto(null)} />
        ) : (
          <>
            <Avatar image={profile.image} size={96} />
            <label className={css.edit}>
              <input type="file" accept="image/jpeg,image/png,image/webp" className="visually-hidden" onChange={choosePhoto} />
              <i className="fa-solid fa-pencil" aria-hidden="true" />
              Edit<span className="visually-hidden"> profile photo</span>
            </label>
          </>
        )}

        <h1 className={css.name}>{fullName(profile.firstname, profile.lastname) || "My account"}</h1>
        <p className={css.phone}>{profile.number || "Please manage your phone number"}</p>

        <div className={css.links}>
          {LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className={css.link}>
              {label}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          ))}
          <label className={`${css.link} ${css.notification}`}>
            Notification
            <input type="checkbox" role="switch" className={css.switch} />
          </label>
          <button type="button" className={css.link} onClick={() => setLogoutOpen(true)}>
            Logout
          </button>
        </div>
      </Card>

      <LogoutModal show={logoutOpen} onHide={() => setLogoutOpen(false)} />
    </AppLayout>
  );
}

export default Profile;
