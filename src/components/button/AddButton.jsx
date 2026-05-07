import "./styleButton/styleButton.css";

function AddButton({ handleAddClient }) {
  return (
    <button className="btn-action" id="addBtn" onClick={handleAddClient}>
      {" "}
      Hinzufügen
    </button>
  );
}

export default AddButton;
