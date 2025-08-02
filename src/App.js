import {useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
// import { 
//   BrowserRouter as Router,
//   Route,
//   Routes,
// } from "react-router-dom";

function App() {

  const [redMode, setredMode] = useState("light");
  const [mode,setMode]= useState("red");
  const [alert,setAlert]= useState(null);

  const toggleRed=()=>{
    if(redMode==="red"){
      setredMode("light")
      document.body.style.backgroundColor="white"
  
    }else{
      setredMode("red")
      document.body.style.backgroundColor="#ff000099"
    }
  }

  const showAlert=(message,type)=>{
    setAlert({
 msg :message,
 type:type
    })
  }

  setTimeout(() => {
    setAlert(null)
  }, 2000);


  const toggleMode=()=>{
   if(mode==="dark"){
    setMode("light");
    document.body.style.backgroundColor="white";
    showAlert(" Light mode has been enabled","Success")
    document.title="Text Utils -light mode"
   }else{
    setMode("dark");
    document.body.style.backgroundColor="#042743";
     showAlert(" Dark mode has been enabled","Success")
      document.title="Text Utils -dark mode"
  }
  }

  
  return (
    <>
  {/* <Router> */}
<Navbar toggleMode={toggleMode} mode={mode}  toggleRed={toggleRed} redMode={redMode} title="TextUtils"/>  
<Alert alert={alert}/>
<div className="container my-3">
<Textform showAlert={showAlert} heading={"Enter the text to analyze below"} mode={mode} />

  
{/* <Routes>

  
  <Route path='/About' element={<About/>}/>

  <Route path='/Textform'element={<Textform showAlert={showAlert} heading={"Enter the text to analyze below"} mode={mode} />}/>

  
</Routes> */}
</div>
{/* </Router>  */}
</>
  );
}

export default App;
