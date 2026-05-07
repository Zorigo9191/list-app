import AddButton from "../button/AddButton";
import InputBirthday from "./InputBirthday";
import InputEmail from "./InputEmail";
import InputFirstName from "./InputFName";
import InputLastName from "./InputLName";
import "./headerStyle/headerStyle.css";
import React, { useState, useEffect } from "react";

export const LOCAL_STORAGE_KEY = "savedClients";

const checkDuplicate = (list, newData) => {
  return list.some(
    (client) =>
      client.firstName.toLowerCase() === newData.firstName.toLowerCase() &&
      client.lastName.toLowerCase() === newData.lastName.toLowerCase(),
  );
};

export function useSavedClients() {
  const [clientsList, setClientsList] = useState(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(clientsList));
  }, [clientsList]);

  const addId = (clientData) => {
    setClientsList((prevList) => {
      const existingIds = prevList.map((c) => c.id);

      let nextId = 1;
      while (existingIds.includes(nextId)) {
        nextId++;
      }

      return [...prevList, { ...clientData, id: nextId }].sort(
        (a, b) => a.id - b.id,
      );
    });
  };

  return [clientsList, setClientsList, addId];
}

function RenderHeader({ clientsList, addId }) {
  const [clientData, setClientData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    birthday: "",
  });

  const handleAddClient = () => {
    if (
      !clientData.firstName ||
      !clientData.lastName ||
      !clientData.email ||
      !clientData.birthday
    ) {
      alert("Bitte Felder ausfüllen!");
      return;
    }

    if (checkDuplicate(clientsList, clientData)) {
      alert("Dieser Name existiert bereits in der Liste!");
      return;
    }

    addId(clientData);
    setClientData({ firstName: "", lastName: "", email: "", birthday: "" });
  };

  return (
    <div className="header-Items">
      <InputFirstName
        value={clientData.firstName}
        setClientData={setClientData}
      />
      <InputLastName
        value={clientData.lastName}
        setClientData={setClientData}
      />
      <InputBirthday
        value={clientData.birthday}
        setClientData={setClientData}
      />
      <InputEmail value={clientData.email} setClientData={setClientData} />
      <AddButton handleAddClient={handleAddClient} />
    </div>
  );
}

export default RenderHeader;
