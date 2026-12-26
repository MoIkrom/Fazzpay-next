import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

import AppLayout from "../../components/layout/AppLayout";
import Card from "../../components/ui/Card";
import StatusMessage from "../../components/ui/StatusMessage";
import ProfileTransfer from "../../components/card_profile_transfer/ProfileTransfer";
import useApi from "../../utils/useApi";
import css from "../../styles/Transfer.module.css";

function Transfer() {
  const router = useRouter();

  // The search lives in the URL; `text` is what is being typed, null until the user types something
  const search = router.query.search || "";
  const [text, setText] = useState(null);
  const users = useApi(router.isReady ? `/user?page=1&limit=4&search=${encodeURIComponent(search)}` : null);
  const results = users.data?.data || [];

  // Search once the typing pauses. Leaving the page cancels it.
  useEffect(() => {
    if (text === null || text === search) return undefined;
    const timer = setTimeout(() => {
      router.replace({ pathname: "/transfer", query: text ? { search: text } : {} }, undefined, { shallow: true });
    }, 500);
    return () => clearTimeout(timer);
  }, [text, search, router]);

  return (
    <AppLayout title="Transfer">
      <Card title="Search Receiver" fill>
        <div className={css.search_box}>
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input type="search" aria-label="Search receiver" placeholder="Search receiver here" value={text ?? search} onChange={(event) => setText(event.target.value)} />
        </div>

        {users.loading ? <StatusMessage type="loading" /> : null}
        {users.error ? (
          <StatusMessage type="error" onRetry={users.retry}>
            {users.error}
          </StatusMessage>
        ) : null}
        {!users.loading && !users.error && results.length === 0 ? <StatusMessage type="empty">{search ? `No receiver found for “${search}”.` : "No receivers yet."}</StatusMessage> : null}
        {!users.loading && results.length > 0 ? (
          <div className={css.list}>
            {results.map((user) => (
              <ProfileTransfer key={user.id} user={user} href={`/transfer/${user.id}`} />
            ))}
          </div>
        ) : null}
      </Card>
    </AppLayout>
  );
}

export default Transfer;
