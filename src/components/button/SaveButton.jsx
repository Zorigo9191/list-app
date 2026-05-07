import "./styleButton/styleButton.css";

function SaveButton({ onClick }) {
  return (
    <button className="btn-action" id="addBtn" onClick={onClick}>
      {" "}
      Speichern
    </button>
  );
}

export default SaveButton;
