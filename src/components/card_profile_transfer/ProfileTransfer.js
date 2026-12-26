import Link from "next/link";
import React from "react";

import Avatar from "../ui/Avatar";
import { fullName } from "../../utils/format";
import css from "./ProfileTransfer.module.css";

// A person you can send money to. With `href` the whole card is a link.
function ProfileTransfer({ user, href }) {
   const content = (
      <>
         <Avatar image={user.image} size={60} />
         <span className={css.profile_data}>
            <span className={css.profile_name}>{fullName(user.firstName, user.lastName)}</span>
            <span className={css.profile_number}>{user.noTelp || "Phone number empty"}</span>
         </span>
      </>
   );

   if (!href) return <div className={css.profile_content}>{content}</div>;

   return (
      <Link href={href} className={`${css.profile_content} ${css.clickable}`}>
         {content}
         <i className="fa-solid fa-chevron-right" aria-hidden="true" />
      </Link>
   );
}

export default ProfileTransfer;
