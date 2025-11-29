import React from "react";
import "./App.css";


function Education(){
    return(
        <div className="page edu-page">
            <h1>Education</h1>
            <div className="edu-card">
                <h2>BCA | Computer Science</h2>
                <h3>Mangalore University </h3>
                <h4>2023-26</h4>
            </div>

            <div className="edu-card">
                <h2>PUC |Commerce</h2>
                <h3>Hindu PU College, Shirva</h3>
                <h4>2021-23</h4>
            </div>

             <div className="edu-card">
                <h2>SSLC</h2>
                <h3>Hindu High School,Shirva</h3>
                <h4>2021</h4>
            </div>
        </div>
    )
}

export default Education;