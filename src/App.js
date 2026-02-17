// import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import About from './Components/About';
// import { useState } from 'react';
import React,{useState} from'react';
import Alert from './Components/Alert';
// import {BrowserRouter, Routes, Route, Link} from "react-router-dom";

function App() {
  const[mode,setMode]=useState('light');// whether dark mode is enabled or not 
  const [alert,setAlert]=useState(null);

  const showAlert =(message,typeOf)=>{
    console.log("show alert called",message,typeOf);
    setAlert({
      message,
      typeOf
    });
    setTimeout(() => {
      setAlert(null);
    }, 2200);
  }

  const toggleMode =()=>{
    if(mode ==='light'){
      setMode('dark')
      showAlert("Dark mode has been enabled","success")
    }else{
      setMode('light')
      showAlert("Light mode has been enabled","success")
    }
  }
  return (
    <> 
    {/* <BrowserRouter> */}
    <Navbar title ="Textutils"  aboutText="About" mode={mode} toggleMode={toggleMode}/>
    <Alert alert = {alert}/>
    <div className='container my-3'>
      <About />
      {/* <Routes>  ← Only ONE Routes */}
      {/* <Route path="/about" element={<About />} /> */}
      {/* <Route path="/" element={<TextForm heading="Text"showAlert={showAlert} mode={mode}/> } /> */}
    {/* </Routes> */}
    <TextForm showAlert={showAlert} heading="Enter the text to analyze" mode={mode}/>
    </div>
    {/* </BrowserRouter> */}
    </>
  );
}

export default App;


