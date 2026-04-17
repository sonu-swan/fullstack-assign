
import React from "react";

export default function Dashboard({jobs}:any){
  return(
    <div>
      {jobs.map((j:any)=>(
        <div key={j.id}>
          {j.filename} - {j.status} - {j.progress}%
        </div>
      ))}
    </div>
  );
}
