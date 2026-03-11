import React, { useEffect, useState } from "react";

function SlotManager(){

  const [slots,setSlots] = useState([]);

  const fetchSlots = async ()=>{

    try{

      const res = await fetch("http://localhost:8080/parking/slots");

      const data = await res.json();

      // ensure slots is always an array
      if(Array.isArray(data)){
        setSlots(data);
      }else{
        setSlots([]);
      }

    }catch(error){
      console.error(error);
      setSlots([]);
    }

  };

  const deleteSlot = async(id)=>{

    await fetch(`http://localhost:8080/parking/slots/${id}`,{
      method:"DELETE"
    });

    fetchSlots();

  };

  const toggleSlot = async(slot)=>{

    await fetch(`http://localhost:8080/parking/slots/${slot.id}?occupied=${!slot.occupied}`,{
      method:"PUT"
    });

    fetchSlots();

  };

  useEffect(()=>{
    fetchSlots();
  },[]);

  return(

    <div className="card shadow p-4 mt-4">

      <h4>Slot Management</h4>

      <table className="table table-bordered">

        <thead className="table-dark">

          <tr>
            <th>Slot Number</th>
            <th>Status</th>
            <th>Toggle</th>
            <th>Delete</th>
          </tr>

        </thead>

        <tbody>

        {slots.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center">
              No slots found
            </td>
          </tr>
        ) : (

          slots.map(slot => (

            <tr key={slot.id}>

              <td>{slot.slotNumber}</td>

              <td>

                {slot.occupied
                ? <span className="text-danger">Occupied</span>
                : <span className="text-success">Available</span>
                }

              </td>

              <td>

                <button
                  className="btn btn-warning"
                  onClick={()=>toggleSlot(slot)}
                >
                  Toggle
                </button>

              </td>

              <td>

                <button
                  className="btn btn-danger"
                  onClick={()=>deleteSlot(slot.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))

        )}

        </tbody>

      </table>

    </div>

  );

}

export default SlotManager;