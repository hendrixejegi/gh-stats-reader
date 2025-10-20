import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App.tsx";
import StatsPage from "./pages/StatsPage.tsx";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://api.github.com/graphql",
    headers: {
      authorization: "Bearer " + import.meta.env.VITE_GITHUB_PAT,
    },
  }),
  cache: new InMemoryCache({
    typePolicies: {
      User: {
        keyFields: [],
      },
    },
  }),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ApolloProvider client={client}>
        <Routes>
          <Route path="/" Component={App} />
          <Route path="/user-stats/:login" Component={StatsPage} />
        </Routes>
      </ApolloProvider>
    </BrowserRouter>
  </StrictMode>,
);
