import { useEffect, useState } from "react";
import "./App.css";

function ComplaintsList() {

  const [complaints, setComplaints] = useState([]);

  const getComplaints = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/complaints/all"
      );

      const data = await response.json();

      setComplaints(data);

    } catch (error) {
      console.log(error);
      alert("Failed to get complaints");
    }
  };


  useEffect(() => {
    getComplaints();
  }, []);


  return (
    <div className="container">

      <div className="login-box">

        <h1>All Complaints</h1>

        {
          complaints.map((item) => (

            <div key={item._id}>

              <h3>{item.title}</h3>

              <p>
                Category: {item.category}
              </p>

              <p>
                Description: {item.description}
              </p>

              <p>
                Email: {item.email}
              </p>

              <p>
                Status: {item.status}
              </p>

              <hr />

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default ComplaintsList;