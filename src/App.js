import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from './Home';
import Education from "./Education";
import Contact from "./Contact";
import Navigation from "./Navigation";
import './App.css';

function App(){
  return(
  <Router>
    <Navigation/>
    <div className="main-container">
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Education" element={<Education/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
      </Routes>
    </div>
  </Router>
  );
}
export default App;