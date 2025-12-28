import React, { useContext, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { PatientContext } from '../context/PatientContext';

function RoomStatus() {
  const { name } = useParams();
  const { updateRoomStatus } = useContext(PatientContext);
  const history = useHistory();
  const [status, setStatus] = useState('Available');

  const update = () => {
    updateRoomStatus(name, status);
    history.push(`/patient/${name}`);
  };

  return (
    <div>
      <h2>Room Status</h2>
      <p>Patient: {name}</p>

      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="Available">Available</option>
        <option value="Occupied">Occupied</option>
      </select>

      <button onClick={update}>Update Status</button>
      <button onClick={() => history.push(`/patient/${name}`)}>
        Back to Patient
      </button>

      <p>Room Status: {status}</p>
    </div>
  );
}

export default RoomStatus;
