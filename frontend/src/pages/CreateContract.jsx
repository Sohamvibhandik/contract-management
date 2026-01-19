import { useEffect, useState } from "react";
import axios from "axios";

function CreateContract() {
  const [blueprints, setBlueprints] = useState([]);
  const [selected, setSelected] = useState(null);
  const [values, setValues] = useState({});
  const [name, setName] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/blueprints")
      .then(res => setBlueprints(res.data));
  }, []);

  const selectBlueprint = (bp) => {
    setSelected(bp);
    const initial = {};
    JSON.parse(bp.fields).forEach(f => {
      initial[f.label] = "";
    });
    setValues(initial);
  };

  const createContract = async () => {
    await axios.post("http://localhost:5000/contracts", {
      name,
      blueprintId: selected.id,
      fields: values
    });
    alert("Contract created");
  };

  return (
    <div>
      <h2>Create Contract</h2>

      <input
        placeholder="Contract Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <select onChange={(e) =>
        selectBlueprint(blueprints[e.target.value])
      }>
        <option>Select Blueprint</option>
        {blueprints.map((bp, i) => (
          <option key={bp.id} value={i}>{bp.name}</option>
        ))}
      </select>

      <br /><br />

      {selected && JSON.parse(selected.fields).map((f, i) => (
        <div key={i}>
          <label>{f.label}</label>
          <input
            onChange={(e) =>
              setValues({ ...values, [f.label]: e.target.value })
            }
          />
        </div>
      ))}

      <br />
      <button onClick={createContract}>Create Contract</button>
    </div>
  );
}

export default CreateContract;
