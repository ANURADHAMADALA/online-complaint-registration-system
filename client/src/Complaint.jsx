import { useState } from "react";
import "./App.css";

function Complaint() {

  const [complaint, setComplaint] = useState({
    title: "",
    category: "",
    description: "",
    email: ""
  });


  const handleChange = (e) => {
    setComplaint({
      ...complaint,
      [e.target.name]: e.target.value
    });
  };


  const submitComplaint = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/complaints/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(complaint)
        }
      );


      const data = await response.json();

      console.log("Status:", response.status);
      console.log("Response:", data);


      if (response.ok) {
        alert(data.message);

        setComplaint({
          title: "",
          category: "",
          description: "",
          email: ""
        });

      } else {
        alert(data.message);
      }


    } catch (error) {

      console.error(error);
      alert("Complaint Failed");

    }

  };


  return (

    <div className="container">

      <div className="login-box">

        <h1>Register Complaint</h1>


        <input
          type="text"
          name="title"
          placeholder="Complaint Title"
          value={complaint.title}
          onChange={handleChange}
        />


        <input
          type="text"
          name="category"
          placeholder="Complaint Category"
          value={complaint.category}
          onChange={handleChange}
        />


        <textarea
          name="description"
          placeholder="Complaint Description"
          value={complaint.description}
          onChange={handleChange}
        />


        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={complaint.email}
          onChange={handleChange}
        />


        <button onClick={submitComplaint}>
          Submit Complaint
        </button>


      </div>

    </div>

  );
}


export default Complaint;