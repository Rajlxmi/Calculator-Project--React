import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  // const [zero,setZero]=useState("");
  const [val,setVal]=useState("");
  const [result,setResult]=useState("");
  // const [three,setThree]=useState(0);
  // const [four,setFour]=useState(0);
  // const [five,setFive]=useState(0);
  // const [six,setSix]=useState(0);
  // const [seven,setSeven]=useState(0);
  // const [eight,setEight]=useState(0);
  // const [nine,setNine]=useState(0);
  // console.log(val.slice(0,(val.length-1)));
  let len=val.length;
  
  return (
    // <div class="d-flex justify-content-center ">
      <div class="container text-center" >
        
        <div class="row">

          <button class="btn btn-warning" >STANDARD CALCULATOR</button>
            <div class="row">
              <h1>{val}</h1>
              {/* <h2>{result}</h2> */}
            </div>
            <div  class="col"><button class="btn btn-primary w-75 h-100 gap-3 mt-1" onClick={()=>setVal(val+"+")}>+</button></div>
            <div class="col"><button class="btn btn-primary w-75 h-100 gap-3 mt-1" 
            
            onClick={()=>setVal(val+"-")}>-</button></div>
            <div class="col"><button class="btn btn-primary w-75 h-100 gap-3 mt-1" onClick={()=>setVal(val+"*")}>X</button></div>
          </div>
          <div class="row">
            {/* <div> */}
              <div  class="col"><button class="btn btn-primary w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+"/")}>/</button></div>
            <div class="col"><button class="btn btn-primary w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+"%")}>%</button></div>
            <div class="col"><button class="btn btn-primary w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+".")}>.</button></div>
            {/* </div> */}
          </div>

          <div class="row">
            {/* <div> */}
              <div  class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+1)} >1</button></div>
            <div class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+2)}>2</button></div>
            <div class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+3)}>3</button></div>
            {/* </div> */}
          </div>

          <div class="row">
            {/* <div> */}
              <div  class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+4)}>4</button></div>
            <div class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+5)}>5</button></div>
            <div class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+6)}>6</button></div>
            {/* </div> */}
          </div>
          <div class="row">
            {/* <div> */}
              <div  class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+7)}>7</button></div>
            <div class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+8)}>8</button></div>
            <div class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+9)}>9</button></div>
            {/* </div> */}
          </div>
          <div class="row">
            {/* <div> */}
              <div  class="col"><button class="btn btn-info w-75 h-75 gap-3 mt-3" onClick={()=>setVal(val+0)}>0</button></div>
            <div class="col"><button class="btn btn-dark w-75 h-75 gap-3 mt-3"
                onClick={
                  ()=>{
                    
                    if(len>0)
                    {
                      setVal(val.slice(0,len-1));
                    }
                  
                }
              }
            > <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-file-x" viewBox="0 0 16 16">
  <path d="M6.146 6.146a.5.5 0 0 1 .708 0L8 7.293l1.146-1.147a.5.5 0 1 1 .708.708L8.707 8l1.147 1.146a.5.5 0 0 1-.708.708L8 8.707 6.854 9.854a.5.5 0 0 1-.708-.708L7.293 8 6.146 6.854a.5.5 0 0 1 0-.708"/>
  <path d="M4 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm0 1h8a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1"/>
</svg>
</button></div>
            <div class="col"><button class="btn btn-danger w-75 h-75 gap-3 mt-3" onClick={()=>{
              setResult("")
              setVal("")
            }}>C</button></div>
            {/* </div> */}
          </div>
          <div class="row">
            {/* <div> */}
              <div  class="col"><button class="btn btn-success w-50 h-75 gap-3 mt-3" onClick={()=>{
              
              setVal(eval(val));
              console.log(typeof(val));
            }}>=</button></div>
          </div>
      </div>

    // </div>
  );
}

export default App;
