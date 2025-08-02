import React,{useState} from 'react'

export default function Textform(props) {
    const handleUpClick=()=>{
        // console.log("uppercase  was clicked"+text)
        let newText=text.toUpperCase();
        setText(newText)
        props.showAlert(" Converted to uppercase","Success");
    }

     const handleLoClick=()=>{
        // console.log("uppercase  was clicked"+text)
        let newText=text.toLowerCase();
        setText(newText)
         props.showAlert(" Converted to lowercase","Success");

    }

    
     const handleclearClick=()=>{
        let newText=" ";
        setText(newText)
         props.showAlert(" Text is cleared","Success");
       
    }

    const handleOnChange=(event)=>{
        // console.log("on change")
        setText(event.target.value)
    }

    const [text,setText]=useState('Enter Text Here');
    //setText=("hello")
  return (
    <>
    <div className="container"style={{color:props.mode==="dark"?"white":"#042743"}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
         <textarea className="form-control"  value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==="dark"?"grey":"white", color:props.mode==="dark"?"white":"#042743"}} id="myBox" rows="8"></textarea>
        </div>
     <button className="btn btn-primary" onClick={handleUpClick}>convert it into uppercase</button>   
     <button className="btn btn-primary mx-4" onClick={handleLoClick}>convert it into lowercase</button>   
     <button className="btn btn-primary mx-1" onClick={handleclearClick}>clear text</button>    
    </div>
    <div className="container my-3"style={{color:props.mode==="dark"?"white":"#042743"}}>
        <h1>your text summary</h1>
        <p>{text.split(" ").length} words {text.length} characters</p>
        <p>{0.008*text.split(" ").length} minutes read</p>
        <h2>preview</h2>
        <p>{text}</p>

    </div>
    </>
  )
}
 