import React, { useState } from "react";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ParkVehicle from "./components/ParkVehicle";
import LeaveVehicle from "./components/LeaveVehicle";
import CreateSlots from "./components/CreateSlots";
import SlotManager from "./components/SlotManager";

function App(){

  const [loggedIn,setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const [refresh,setRefresh] = useState(false);

  const refreshDashboard = ()=>{
    setRefresh(!refresh);
  };

  const logout = ()=>{
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  if(!loggedIn){
    return <Login onLogin={()=>setLoggedIn(true)} />;
  }

  return(

    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>Smart Parking Management System</h2>

        <button
          className="btn btn-dark"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      <div className="row g-4">

        <div className="col-md-4">
          <CreateSlots refreshDashboard={refreshDashboard}/>
        </div>

        <div className="col-md-4">
          <ParkVehicle refreshDashboard={refreshDashboard}/>
        </div>

        <div className="col-md-4">
          <LeaveVehicle refreshDashboard={refreshDashboard}/>
        </div>

      </div>

      <div className="mt-4">
        <Dashboard key={refresh}/>
      </div>

      <SlotManager key={refresh}/>

    </div>

  );

}

export default App;