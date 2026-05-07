import "./styleButton/styleButton.css";

function EditButton({ onClick }) {
  return (
    <button className="btn-action" id="editBtn" onClick={onClick}>
      Bearbeiten
    </button>
  );
}

export default EditButton;
