import DelButton from "../button/DelButton";
import EditButton from "../button/EditButton";
import SaveButton from "../button/SaveButton";
import { useSavedClients } from "../header/RenderHeader";
import "./RenderData.css";
import React, { useState } from "react";

function RenderData({ clientsList, setClientsList }) {
  const [editingId, setEditingId] = useState(null);
  const [tempData, setTempData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    birthday: "",
  });

  const startEdit = (client) => {
    setEditingId(client.id);
    setTempData({ ...client });
  };

  const saveEdit = () => {
    setClientsList((prevList) =>
      prevList.map((client) =>
        client.id === editingId ? { ...tempData } : client,
      ),
    );
    setEditingId(null);
  };

  const deleteClient = (id) => {
    setClientsList((prevList) => prevList.filter((client) => client.id !== id));
  };

  if (!clientsList || clientsList.length === 0) {
    return <div className="render-data"> Keine Klienten gefunden.</div>;
  }

  return (
    <div className="render-data">
      {clientsList.map((client) => (
        <div key={client.id} className="render-item">
          {editingId === client.id ? (
            <div className="edit-inputs">
              <input
                value={tempData.firstName}
                onChange={(e) =>
                  setTempData({ ...tempData, firstName: e.target.value })
                }
              />
              <input
                value={tempData.lastName}
                onChange={(e) =>
                  setTempData({ ...tempData, lastName: e.target.value })
                }
              />
              <input
                value={tempData.email}
                onChange={(e) =>
                  setTempData({ ...tempData, email: e.target.value })
                }
              />
              <input
                type="date"
                value={tempData.birthday}
                onChange={(e) =>
                  setTempData({ ...tempData, birthday: e.target.value })
                }
              />

              <div className="editDeleteBtn">
                <SaveButton onClick={saveEdit} />
                <button className="breakBtn" onClick={() => setEditingId(null)}>
                  {" "}
                  Abbrechen
                </button>
              </div>
            </div>
          ) : (
            <>
              <p>
                <strong>Name:</strong> {client.firstName} {client.lastName}
              </p>
              <p>
                <strong>Email:</strong> {client.email}
              </p>
              <p>
                <strong>Geburtstag:</strong> {client.birthday}
              </p>
              <div className="editDeleteBtn">
                <EditButton onClick={() => startEdit(client)} />
                <DelButton onClick={() => deleteClient(client.id)} />
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default RenderData;
