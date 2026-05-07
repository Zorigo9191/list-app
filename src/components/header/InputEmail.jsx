import "./headerStyle/headerStyle.css";

function InputEmail({ value, setClientData }) {
  return (
    <div className="input-item">
      <label htmlFor="Email">E-mail Adresse:</label>
      <input
        id="Email"
        type="email"
        className="EMail"
        value={value}
        onChange={(e) =>
          setClientData((prevData) => ({
            ...prevData,
            email: e.target.value,
          }))
        }
        placeholder=" E-mail Adresse eingeben"
      ></input>
    </div>
  );
}

export default InputEmail;
