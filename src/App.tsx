import React, { useState, useCallback, useMemo } from "react";
import { Link } from "react-router";

import { useLazyQuery } from "@apollo/client/react";
import { GET_USERS_LIST } from "./graphql/queries/getUsersList";
import type { PageInfo, SearchResult } from "./graphql/queries/getUsersList";

import { Search } from "lucide-react";
import styles from "./searchbox.module.css";
import profilePicturePlaceholder from "./assets/profile-picture-placeholder.jpg";

export default function App() {
  const [searchValue, setSearchValue] = useState("");
  const [getUsersList, { loading, data }] = useLazyQuery(GET_USERS_LIST);

  const handleSearchInputChange = useCallback(function (
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const value = event.target.value;
    setSearchValue(value);
  }, []);

  const handleNextQuery = function (pageInfo: PageInfo) {
    const endCursor = pageInfo?.hasNextPage ? pageInfo?.endCursor : null;
    getUsersList({ variables: { query: searchValue, endCursor } });
  };

  const handlePreviousQuery = function (pageInfo: PageInfo) {
    const startCursor = pageInfo?.hasPreviousPage
      ? pageInfo?.startCursor
      : null;
    getUsersList({ variables: { query: searchValue, startCursor } });
  };

  const memoizedResult = useMemo(() => data?.search, [data?.search]);

  return (
    <div className="font-inter bg-primary-100 min-h-screen">
      <div className="space-y-8 p-8">
        <header className="flex flex-col items-center justify-center">
          <h1 className="mb-4 text-6xl font-bold">GitHub Stats Reader</h1>
          <div className={styles.search_box}>
            <input
              type="text"
              placeholder="Search by username"
              value={searchValue}
              onChange={handleSearchInputChange}
            />
            <button
              onClick={() =>
                getUsersList({ variables: { query: searchValue } })
              }
            >
              <Search />
            </button>
          </div>
        </header>
        <main>
          {loading && <div>Loading</div>}

          {memoizedResult && (
            <div className="space-y-8">
              <SearchResults result={memoizedResult} />

              {memoizedResult.pageInfo.hasNextPage && (
                <div className="flex justify-center gap-4">
                  <button
                    className="bg-primary-200 cursor-pointer rounded-lg px-2.5 py-2 font-semibold"
                    onClick={() => handlePreviousQuery(memoizedResult.pageInfo)}
                  >
                    Previous
                  </button>
                  <button
                    className="bg-primary-200 cursor-pointer rounded-lg px-2.5 py-2 font-semibold"
                    onClick={() => handleNextQuery(memoizedResult.pageInfo)}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const SearchResults = React.memo(({ result }: { result: SearchResult }) => (
  <div className="space-y-8">
    <div>Results: {result.userCount}</div>
    <div className="grid grid-cols-4 gap-4">
      {result.nodes.map((user, idx) => (
        <div
          key={idx}
          className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-lg"
        >
          <img
            src={user.avatarUrl || profilePicturePlaceholder}
            alt={user.name}
            width={80}
            height={80}
            className="rounded-full"
          />
          <div className="space-y-1">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm">{user.login}</p>
            <Link
              to={`/user-stats/${user.login}`}
              className="bg-primary-200 cursor-pointer rounded-lg px-2 py-1"
            >
              View
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
));
