import React from "react";
import './App.css';
import Nagu from './assets/Nagu.jpg';

function Home() {
    return (
        <div className="page home-page">
            <img src={Nagu} className="profile-img" />
            <h2> Hi,I'm <span  className="highlight-word">Nagaveni.</span></h2>
            <p>I'm currently learning the <span className="highlight-word" >MERN</span> stack and building projects to grow as a developer.</p>
        </div>
    )
}
export default Home;