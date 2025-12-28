import React, { createContext, useState } from 'react';

export const PatientContext = createContext();

export function PatientProvider({ children }) {
  const [patients, setPatients] = useState([]);

  const addPatient = (patient) => {
    setPatients([...patients, patient]);
  };

  const updateRoomStatus = (name, status) => {
    setPatients(
      patients.map(p =>
        p.name === name ? { ...p, roomStatus: status } : p
      )
    );
  };

  return (
    <PatientContext.Provider value={{ patients, addPatient, updateRoomStatus }}>
      {children}
    </PatientContext.Provider>
  );
}
