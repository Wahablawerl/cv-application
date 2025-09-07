import { useState } from "react";

function Education() {
  const [editing, setEditing] = useState(true);
  const [edu, setEdu] = useState({
    school: "",
    study: "",
    date: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setEdu({ ...edu, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setEditing(false);
  }

  function handleEdi() {
    setEditing(true);
  }
  return (
    <div className="section">
      {editing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="school"
            placeholder="School name"
            value={edu.school}
            onChange={handleChange}
          />
          <input
            type="text"
            name="study"
            placeholder="Title of study"
            value={edu.study}
            onChange={handleChange}
          />
          <input
            type="text"
            name="date"
            placeholder="Date of study"
            value={edu.date}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="display-info">
          <p>
            <strong>School:</strong> {edu.school}
          </p>
          <p>
            <strong>Study:</strong> {edu.study}
          </p>
          <p>
            <strong>Date:</strong> {edu.date}
          </p>
          <button onClick={handleEdi}>Edit</button>
        </div>
      )}
    </div>
  );
}
export default Education;
