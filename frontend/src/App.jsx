import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import CreateBlueprint from "./pages/CreateBlueprint";
import CreateContract from "./pages/CreateContract";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Contract Management Platform</h1>

      <button onClick={() => setPage("dashboard")}>Dashboard</button>
      <button onClick={() => setPage("blueprint")}>Create Blueprint</button>
      <button onClick={() => setPage("contract")}>Create Contract</button>

      <hr />

      {page === "dashboard" && <Dashboard />}
      {page === "blueprint" && <CreateBlueprint />}
      {page === "contract" && <CreateContract />}
    </div>
  );
}

export default App;
