import React, { useEffect, useState } from "react";

function Dashboard() {

  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    totalSlots: 0,
    availableSlots: 0,
    occupiedSlots: 0
  });

  const fetchHistory = async () => {

    const res = await fetch("http://localhost:8080/parking/history");
    const data = await res.json();

    setHistory(data);

  };

  const fetchStats = async () => {

    const res = await fetch("http://localhost:8080/parking/stats");
    const data = await res.json();

    setStats(data);

  };

  const deleteHistory = async () => {

    await fetch("http://localhost:8080/parking/history",{
      method:"DELETE"
    });

    alert("Parking history deleted");

    fetchHistory();
    fetchStats();

  };

  useEffect(()=>{

    fetchHistory();
    fetchStats();

  },[]);

  return (

    <div className="card shadow p-4">

      <h4 className="mb-3">Parking Dashboard</h4>

      {/* SLOT STATISTICS */}

      <div className="row mb-4">

        <div className="col-md-4">

          <div className="card text-center bg-light p-3">

            <h6>Total Slots</h6>
            <h3>{stats.totalSlots}</h3>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-center bg-light p-3">

            <h6>Available Slots</h6>
            <h3>{stats.availableSlots}</h3>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-center bg-light p-3">

            <h6>Occupied Slots</h6>
            <h3>{stats.occupiedSlots}</h3>

          </div>

        </div>

      </div>

      {/* DELETE BUTTON */}

      <button
        className="btn btn-danger mb-3"
        onClick={deleteHistory}
      >
        Clear Parking History
      </button>

      {/* PARKING HISTORY TABLE */}

      <table className="table table-striped table-bordered">

        <thead className="table-dark">

          <tr>
            <th>Vehicle</th>
            <th>Slot</th>
            <th>Entry Time</th>
            <th>Exit Time</th>
            <th>Fee</th>
          </tr>

        </thead>

        <tbody>

          {history.map((h,index)=>(

            <tr key={index}>

              <td>{h.vehicleNumber}</td>
              <td>{h.slotNumber}</td>
              <td>{h.entryTime}</td>
              <td>{h.exitTime || "-"}</td>
              <td>{h.fee}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Dashboard;