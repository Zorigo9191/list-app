import "./styleButton/styleButton.css";

function DelButton({ onClick }) {
  return (
    <button className="btn-action" id="delBtn" onClick={onClick}>
      {" "}
      Löschen{" "}
    </button>
  );
}

export default DelButton;
