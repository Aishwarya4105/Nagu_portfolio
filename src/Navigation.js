import React from "react";
import {Link} from "react-router-dom";
import "./App.css";

function Navigation(){
    return(
        <nav className="navbar">
            <div className="logo">Nagaveni</div>
            <ul className="nav-ul">
                <li className="nav-links"><Link to="/">home</Link></li>
                <li className="nav-links"><Link to="/Education">about</Link></li>
                <li className="nav-links"><Link to="/contact">contact</Link></li>
            </ul>
        </nav>
    )
}
export default Navigation;