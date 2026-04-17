
import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./components/Dashboard";

export default function App(){
  const [jobs,setJobs]=useState<any[]>([]);
  useEffect(()=>{fetchJobs();},[]);
  const fetchJobs=async()=>{
    const res=await axios.get("http://localhost:8000/jobs");
    setJobs(res.data);
  };
  return(
    <div>
      <h1>Async Processing System</h1>
      <Dashboard jobs={jobs}/>
    </div>
  );
}
