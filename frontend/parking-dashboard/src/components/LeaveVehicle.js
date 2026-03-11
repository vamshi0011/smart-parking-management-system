import React, { useState } from "react";

function LeaveVehicle({refreshDashboard}){

  const [vehicleNumber,setVehicleNumber] = useState("");

  const exitVehicle = async ()=>{

    await fetch(`http://localhost:8080/parking/exit?vehicleNumber=${vehicleNumber}`,{
      method:"POST"
    });

    setVehicleNumber("");

    refreshDashboard();

  };

  return(

    <div className="card p-3">

      <h5>Vehicle Exit</h5>

      <input
        className="form-control mb-2"
        placeholder="Vehicle Number"
        value={vehicleNumber}
        onChange={(e)=>setVehicleNumber(e.target.value)}
      />

      <button
        className="btn btn-danger"
        onClick={exitVehicle}
      >
        Exit Vehicle
      </button>

    </div>

  );

}

export default LeaveVehicle;