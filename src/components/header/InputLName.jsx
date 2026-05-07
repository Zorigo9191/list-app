import "./headerStyle/headerStyle.css";

function InputLastName({ value, setClientData }) {
  return (
    <div className="input-item">
      <label htmlFor="Lastname">Nachname:</label>
      <input
        id="lastName"
        type="text"
        className="LName"
        value={value}
        onChange={(e) =>
          setClientData((prevData) => ({
            ...prevData,
            lastName: e.target.value,
          }))
        }
        placeholder="Nachname eingeben"
      ></input>
    </div>
  );
}

export default InputLastName;
