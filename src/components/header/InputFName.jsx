import "./headerStyle/headerStyle.css";

function InputFirstName({ value, setClientData }) {
  return (
    <div className="input-item">
      <label htmlFor="Firstname">Vorname:</label>
      <input
        id="firstName"
        type="text"
        className="FName"
        value={value}
        onChange={(e) =>
          setClientData((prevData) => ({
            ...prevData,
            firstName: e.target.value,
          }))
        }
        placeholder="Vorname eingeben"
      ></input>
    </div>
  );
}

export default InputFirstName;
