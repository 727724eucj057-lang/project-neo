import React, { useContext } from 'react';
import { PatientContext } from '../context/PatientContext';
import { Link } from 'react-router-dom';

function PatientList() {
  const { patients } = useContext(PatientContext);

  return (
    <div>
      <h2>Patients</h2>
      {patients.map((p, i) => (
        <div key={i}>
          <Link to={`/patient/${p.name}`}>{p.name}</Link>
        </div>
      ))}
    </div>
  );
}

export default PatientList;
