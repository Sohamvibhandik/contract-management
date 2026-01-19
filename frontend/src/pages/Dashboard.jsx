import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [contracts, setContracts] = useState([]);

  const load = () => {
    axios.get("http://localhost:5000/contracts")
      .then(res => setContracts(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const changeStatus = async (id, nextStatus) => {
    await axios.post(`http://localhost:5000/contracts/${id}/status`, {
      nextStatus
    });
    load();
  };

  return (
    <div>
      <h2>Contracts</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {contracts.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.status}</td>
              <td>
                <button onClick={() => changeStatus(c.id, "APPROVED")}>Approve</button>
                <button onClick={() => changeStatus(c.id, "SENT")}>Send</button>
                <button onClick={() => changeStatus(c.id, "SIGNED")}>Sign</button>
                <button onClick={() => changeStatus(c.id, "LOCKED")}>Lock</button>
                <button onClick={() => changeStatus(c.id, "REVOKED")}>Revoke</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
