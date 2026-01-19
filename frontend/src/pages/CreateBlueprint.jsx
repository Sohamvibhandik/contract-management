import { useState } from "react";
import axios from "axios";

function CreateBlueprint() {
  const [name, setName] = useState("");
  const [fields, setFields] = useState([]);

  const addField = () => {
    setFields([
      ...fields,
      { type: "Text", label: "", x: 0, y: 0 }
    ]);
  };

  const updateField = (index, key, value) => {
    const updated = [...fields];
    updated[index][key] = value;
    setFields(updated);
  };

  const submitBlueprint = async () => {
    await axios.post("http://localhost:5000/blueprints", {
      name,
      fields
    });
    alert("Blueprint created");
    setName("");
    setFields([]);
  };

  return (
    <div>
      <h2>Create Blueprint</h2>

      <input
        placeholder="Blueprint Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={addField}>Add Field</button>

      {fields.map((field, index) => (
        <div key={index} style={{ marginTop: "10px" }}>
          <select
            value={field.type}
            onChange={(e) =>
              updateField(index, "type", e.target.value)
            }
          >
            <option>Text</option>
            <option>Date</option>
            <option>Signature</option>
            <option>Checkbox</option>
          </select>

          <input
            placeholder="Label"
            value={field.label}
            onChange={(e) =>
              updateField(index, "label", e.target.value)
            }
          />

          <input
            type="number"
            placeholder="X"
            value={field.x}
            onChange={(e) =>
              updateField(index, "x", e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Y"
            value={field.y}
            onChange={(e) =>
              updateField(index, "y", e.target.value)
            }
          />
        </div>
      ))}

      <br />
      <button onClick={submitBlueprint}>Save Blueprint</button>
    </div>
  );
}

export default CreateBlueprint;
