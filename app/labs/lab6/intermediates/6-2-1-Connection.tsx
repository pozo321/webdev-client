"use client";
import { useState } from "react";
import * as client from "../client";
import type { Status } from "../client";

export default function ConnectionStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const readStatus = async () => {
    try {
      setStatus(await client.fetchStatus());
      setErrorMessage(null);
    } catch {
      setStatus(null);
      setErrorMessage("Could not reach the server.");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <button onClick={readStatus} id="wd-lab6-status-button"
        className="rounded bg-blue-600 px-3 py-1 text-white">
        Read status
      </button>
      {status && (
        <p id="wd-lab6-status">
          {status.connected ? "Connected" : "Not connected"}
          {status.database && <> to database <b>{status.database}</b></>}
        </p>
      )}
      {errorMessage && <p id="wd-lab6-status-error" className="text-red-700">{errorMessage}</p>}
      <hr />
    </div>
  );
}
