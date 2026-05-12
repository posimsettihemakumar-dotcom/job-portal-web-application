import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/login.css";

function JobList() {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const handleApply = (job) => {
    let applied = JSON.parse(localStorage.getItem("appliedJobs")) || [];
    if (!applied.find(j => j.id === job.id)) {
        applied.push(job);
        alert("Applied sucessfully")
        localStorage.setItem("appliedJobs", JSON.stringify(applied));
    }
};

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        axios.get("http://127.0.0.1:8000/api/jobs/", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(res => {
            setJobs(res.data);
        })
        .catch(err => {
            console.log(err);

            if (err.response && err.response.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
            }
        });

    }, [navigate]);

    
    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1 className="title">Job Listings</h1>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search by job title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="job-container">
                {filteredJobs.length === 0 ? (
                    <p>No jobs available</p>
                ) : (
                    filteredJobs.map(job => (
                        <div key={job.id} className="job-card">
                            <h3>{job.title}</h3>
                            <p><strong>Company:</strong> {job.company}</p>
                            <p><strong>Location:</strong> {job.location}</p>
                            <p><strong>Salary:</strong> {job.salary} LPA</p>
                             <p><strong>Skills:</strong> {job.description} </p>

                           <button onClick={() => handleApply(job)}>
                                    {JSON.parse(localStorage.getItem("appliedJobs") || "[]")
                                        .some(j => j.id === job.id)
                                        ? "Applied"
                                        : "Apply"}
                            </button>
                            
                        </div>
                        
                    ))
                )}
    
            </div>
        </div>
    );
}

export default JobList;