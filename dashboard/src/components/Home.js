import React, { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import { API_URL, getToken, getUser, saveSession, authHeader, LANDING_URL } from "../utils/auth";

const Home = () => {
  
  const [checking, setChecking] = useState(true);

  useEffect(() => {

    const params = new URLSearchParams(window.location.search);
    const incomingToken = params.get("token");

    if (incomingToken) {
      saveSession(incomingToken, null);
    
      params.delete("token");
      const cleanSearch = params.toString();
      window.history.replaceState(
        {},
        "",
        window.location.pathname + (cleanSearch ? `?${cleanSearch}` : "")
      );
    }
    if (!getToken()) {
      window.location.href = `${LANDING_URL}/login`;
      return;
    }

    if (!getUser()) {
      axios
        .get(`${API_URL}/api/auth/me`, { headers: authHeader() })
        .then((res) => {
          saveSession(getToken(), res.data.user);
          setChecking(false);
        })
        .catch((err) => {
          console.error("Failed to load profile:", err);
          window.location.href = `${LANDING_URL}/login`;
        });
      return;
    }

    setChecking(false);
  }, []);

  if (checking) {
    return null;
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
