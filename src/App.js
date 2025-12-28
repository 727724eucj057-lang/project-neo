import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';
import { PatientProvider } from './context/PatientContext';

import PatientList from './components/PatientList';
import AddPatient from './components/AddPatient';
import PatientDetails from './components/PatientDetails';
import RoomStatus from './components/RoomStatus';

function App() {
  return (
    <PatientProvider>
      <Router>
        <nav>
          <Link to="/">Patient List</Link>{' '}
          <Link to="/add">Add Patient</Link>
        </nav>

        <Switch>
          <Route exact path="/" component={PatientList} />
          <Route path="/add" component={AddPatient} />
          <Route path="/patient/:name" component={PatientDetails} />
          <Route path="/room/:name" component={RoomStatus} />
        </Switch>
      </Router>
    </PatientProvider>
  );
}

export default App;
