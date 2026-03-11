import React, { useState } from "react";

function ParkVehicle({refreshDashboard}){

  const [vehicleNumber,setVehicleNumber] = useState("");

  const parkVehicle = async ()=>{

    await fetch("http://localhost:8080/parking/park",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        vehicleNumber
      })
    });

    setVehicleNumber("");

    refreshDashboard();

  };

  return(

    <div className="card p-3">

      <h5>Park Vehicle</h5>

      <input
        className="form-control mb-2"
        placeholder="Vehicle Number"
        value={vehicleNumber}
        onChange={(e)=>setVehicleNumber(e.target.value)}
      />

      <button
        className="btn btn-success"
        onClick={parkVehicle}
      >
        Park Vehicle
      </button>

    </div>

  );

}

export default ParkVehicle;