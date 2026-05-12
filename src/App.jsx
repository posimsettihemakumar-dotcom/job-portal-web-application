import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobList from "./components/JobList";
import Login from "./components/Login";
import Register from "./components/Register";
import AppliedJobs from "./components/AppliedJobs";
import Aboutus from "./components/Aboutus";
import Contactus from "./components/Contactus";
import Settings from "./components/Settings";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />

        <div className="content">
          <Routes>
            <Route path="/" element={<JobList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/applied" element={<AppliedJobs />} />
            <Route path="/about" element={<Aboutus />} />
            <Route path="/contact" element={<Contactus />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;