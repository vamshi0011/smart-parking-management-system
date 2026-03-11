import React, { useState } from "react";
import { createSlots } from "../services/api";

function CreateSlots() {

  const [slots, setSlots] = useState("");

  const handleCreate = async () => {

    try {

      await createSlots(slots);

      alert("Slots created successfully");

      setSlots("");

    } catch (error) {

      console.error(error);
      alert("Error creating slots");

    }

  };

  return (

    <div className="card shadow p-3">

      <h5>Create Parking Slots</h5>

      <input
        className="form-control mb-2"
        placeholder="Number of slots"
        value={slots}
        onChange={(e)=>setSlots(e.target.value)}
      />

      <button
        className="btn btn-primary w-100"
        onClick={handleCreate}
      >
        Create Slots
      </button>

    </div>

  );
}

export default CreateSlots;