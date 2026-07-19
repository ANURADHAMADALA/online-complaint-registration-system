import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });


  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };


  const handleLogin = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/users/login",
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


      if (response.ok) {
        navigate("/complaint");
      }


    } catch (error) {

      console.log(error);
      alert("Login Failed");

    }

  };


  return (

    <div className="container">

      <div className="login-box">

        <h1>Login</h1>


        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={user.email}
          onChange={handleChange}
        />


        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={user.password}
          onChange={handleChange}
        />


        <button onClick={handleLogin}>
          Login
        </button>


      </div>

    </div>

  );

}


export default Login;