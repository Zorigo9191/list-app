import "./headerStyle/headerStyle.css";

function InputBirthday({ value, setClientData }) {
  return (
    <div className="input-item">
      <label htmlFor="birthday"> Geburtsdatum : </label>
      <input
        id="birthday"
        type="date"
        className="input-date"
        value={value}
        onChange={(e) =>
          setClientData((prevData) => ({
            ...prevData,
            birthday: e.target.value,
          }))
        }
      />
    </div>
  );
}

export default InputBirthday;
