import React ,{useState}from 'react'


export default function TextForm(props) {
    const handleUpClick =()=>{
        console.log("Uppercase was clicked"+text);
        setText(text.toUpperCase());
        props.showAlert("Converted to uppercase","Success")
    }
     const handleLowClick =()=>{
        console.log("Lowercase was clicked"+text);
        setText(text.toLowerCase());
    }
     const handleClearClick =()=>{
        console.log("clear was clicked");
        setText("");
    }
    const handleOnChange =(event)=>{
        console.log("On change");
        setText(event.target.value);
    }

    const [text,setText] = useState('')
   // text = "New text"; WRONG WAY TO CHANGE THE STATE
   // setText(" New Text"); //  CORRECT WAY TO CHNAGE THE STATE
  return (
    <>
    <div className ="container">
        <h1>{props.heading}</h1>
        <div className="mb-3">
         <textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="5"></textarea>
        </div>
        <button className="btn btn-primary mx-3" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary mx-3" onClick={handleLowClick}>Convert to Lowercase</button>
         <button className="btn btn-primary mx-3" onClick={handleClearClick}>Clear text</button>
    </div>
    <div className="container my-3">
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h3>Preview</h3>
        <p>{text}</p>
    </div>
    </>
  )
}
