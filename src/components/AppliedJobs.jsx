import "../css/appliedjobs.css";

function AppliedJobs() {
  const jobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
  const handlewithdraw=(id)=>{
    const updatedJobs=jobs.filter(job=>job.id!==id);
    localStorage.setItem("appliedJobs",JSON.stringify(updatedJobs));
    window.location.reload();
  };

  return (
    <div className="applied-container">
      <h2>Applied Jobs</h2>

      {jobs.length === 0 ? (
        <p className="no-jobs">No applied jobs</p>
      ) : (
        <div className="job-list">
          {jobs.map((job, index) => (
            <div className="job-card" key={job.id || index}>
              <p>{job.title}</p>
              <p>{job.company}</p>
              <span className="status">Applied</span>
              <button className="withdraw-btn" onClick={()=>handlewithdraw(job.id)}>Withdraw</button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AppliedJobs;