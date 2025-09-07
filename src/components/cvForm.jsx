import GeneralInfo from "./GeneralInfo";
import Education from "./Education";
import Expreance from "./Expreance";

function CVForm() {
  return (
    <div className="cv-form">
      <GeneralInfo />
      <Education />
      <Expreance />
    </div>
  );
}
export default CVForm;
