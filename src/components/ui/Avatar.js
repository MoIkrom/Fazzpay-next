import React, { useEffect, useState } from "react";
import Image from "next/image";

const FALLBACK = process.env.CLOUDINARY_LINK;

function Avatar({ image, size = 52 }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [image]);

  const hasPhoto = Boolean(image) && !failed;

  return (
    <Image
      src={hasPhoto ? image : FALLBACK}
      // The backend already stores photos small
      unoptimized={hasPhoto}
      width={size}
      height={size}
      alt=""
      style={{ flex: "none", width: size, height: size, borderRadius: 12, objectFit: "cover", background: "var(--color-soft)" }}
      onError={() => setFailed(true)}
    />
  );
}

export default Avatar;
