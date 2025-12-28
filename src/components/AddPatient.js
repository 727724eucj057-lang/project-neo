import React, { useContext, useState } from 'react';
import { PatientContext } from '../context/PatientContext';
import { useHistory } from 'react-router-dom';

function AddPatient() {
  const { addPatient } = useContext(PatientContext);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const history = useHistory();

  const submit = () => {
    addPatient({ name, age, roomStatus: 'Available' });
    history.push('/');
  };

  return (
    <div>
      <h2>New Patient</h2>

      <input placeholder="patient name" onChange={e => setName(e.target.value)} />
      <input placeholder="age" onChange={e => setAge(e.target.value)} />

      <button onClick={submit}>Submit</button>
    </div>
  );
}

export default AddPatient;
