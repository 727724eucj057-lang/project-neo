import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PatientContext } from '../context/PatientContext';

function PatientDetails() {
  const { name } = useParams();
  const { patients } = useContext(PatientContext);

  const patient = patients.find(p => p.name === name);
  if (!patient) return <p>Patient not found</p>;

  return (
    <div>
      <h2>{patient.name}</h2>
      <p>Age: {patient.age}</p>
      <p>Room Status: {patient.roomStatus || 'Available'}</p>
      <Link to={`/room/${patient.name}`}>Update Room Status</Link>
    </div>
  );
}

export default PatientDetails;
