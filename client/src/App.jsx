import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Complaint from "./Complaint";
import ComplaintsList from "./ComplaintsList";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/complaint" element={<Complaint />} />

        <Route path="/admin" element={<ComplaintsList />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;