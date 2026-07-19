import { useState } from "react";
import "./App.css";

function Register() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    mobile: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(user)
        }
      );

      const data = await response.json();

      alert(data.message);

    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };


  return (
    <div className="container">
      <div className="login-box">

        <h1>User Registration</h1>

        <input
          name="name"
          value={user.name}
          placeholder="Enter Full Name"
          onChange={handleChange}
        />


        <input
          name="email"
          value={user.email}
          placeholder="Enter Email"
          onChange={handleChange}
        />


        <input
          name="password"
          value={user.password}
          type="password"
          placeholder="Enter Password"
          onChange={handleChange}
        />


        <input
          name="mobile"
          value={user.mobile}
          placeholder="Enter Mobile Number"
          onChange={handleChange}
        />


        <button onClick={handleRegister}>
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;