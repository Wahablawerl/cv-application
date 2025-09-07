import { useState } from "react";

function Expreance() {
  const [editing, setEditing] = useState(true);
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setExp({ ...exp, [name]: value });
  }
  function handleEdit() {
    setEditing(true);
  }
  function handleSubmit(e) {
    e.preventDefault();
    setEditing(false);
  }
  return (
    <div className="section">
      {editing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={exp.company}
            onChange={handleChange}
          />
          <input
            type="text"
            name="position"
            placeholder="Position Title"
            value={exp.position}
            onChange={handleChange}
          />
          <textarea
            name="responsibilities"
            placeholder="Main Responsibilities"
            value={exp.responsibilities}
            onChange={handleChange}
          />
          <input
            type="text"
            name="from"
            placeholder="From"
            value={exp.from}
            onChange={handleChange}
          />
          <input
            type="text"
            name="until"
            placeholder="Until"
            value={exp.until}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="display-info">
          <p>
            <strong>Company:</strong> {exp.company}
          </p>
          <p>
            <strong>Position:</strong> {exp.position}
          </p>
          <p>
            <strong>Responsibilities:</strong> {exp.responsibilities}
          </p>
          <p>
            <strong>From:</strong> {exp.from}
          </p>
          <p>
            <strong>Until:</strong> {exp.until}
          </p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Expreance;
