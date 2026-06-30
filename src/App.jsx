  import { use, useState } from "react";

function App() {
  const arr=["Rock","Paper","Scissor"]
  const[state,setState]=useState("")
  const[Computer,setComputer]=useState("")
  const[Result,setResult]=useState("")
  const handleReset=()=>{
    setState("");
    setComputer("");
    setResult("")
  }
  const handleChange=()=>{
    let m=Math.floor(Math.random()*3)
   setComputer(arr[m])
   return arr[m]
  }
  const handleRes=(s,c)=>{
    if(s==c){
      setResult("Draw");
    }
    else if(s=="Rock" && c=="Scissor" || 
          s=="Paper" && c=="Rock" ||
          s=="Scissor" && c=="Paper"
    ){
      setResult("Win")
    }
    else{
      setResult("Loss");
    }
  }
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "cyan",
          width: "100vw",
          height: "100vh",
          background: "linear-gradient(to right, #667eea, #764ba2)",
        }}
      >

        <div
          style={{
            background: "rgba(232, 218, 238, 0.74)",
            // background: '#ffffff',
            color: "#333",
            backdropfilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            width: "500px",
            height: "470px",
          }}
        >
          
          <h1 style={{ textAlign: "center" }}>Rock Paper Scissor</h1>
          <div style={{
            display:'flex',
            // justifyContent:'center'
            alignItems:"center"
          }}>
            <div
              style={{
                margin: "40px",
                border: "2px solid black",
                borderRadius: "10px",
                width:'100px',
                height:'100px',
                textAlign:'center',

              }}
            >
              <h5>You</h5>
              <p>{state}</p>
            </div>
            <div  style={{
                 width: "100px",
    height: "75px",
    borderRadius: "50%",
    backgroundColor: "red",
margin: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    color: "white",
    fontWeight: "bold",
              }}>
              <h5>VS</h5>
            </div>
            <div  style={{
                margin: "40px",
                border: "2px solid black",
                borderRadius: "10px",
                textAlign:'center',
                width:'100px',
                height:'100px'
              }}>
              <h5>Computer</h5>
              <p>{Computer}</p>
            </div>
          </div>
          {/* <div style={{textAlign:"center"}}>
            Round /5
          </div> */}
          <div style={{textAlign:"center"}}>
            Make Your Choice
          </div>
          <div style={{textAlign:"center"}}>
          <img src="https://imgs.search.brave.com/JfHjgW7_8WszEJ5ZUH2_2QXvnu1KQbaYF45hbRFB9E8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWdw/cm94eS5hdHRpYy5z/aC9pbnNlY3VyZS9m/OndlYnAvcTo5MC93/OjE5MjAvcGxhaW4v/aHR0cHM6Ly9hdHRp/Yy5zaC9zN3Q2MzM5/aGhjM3lhcTB1dWgw/Y2s4ODlremx6" style={{
            width:'100px' 
          }}
          onClick={()=>{setState("Rock")
            let computerChoice = handleChange();

  handleRes("Rock", computerChoice);
          }
          } /> 
          <img src="https://imgs.search.brave.com/JoCtME2QnBgts6QHBDoimz_2q7OozvECac3ux80Avws/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTcv/NDU1LzY4MC9zbWFs/bC9zdHVubmluZy1j/bGFzc2ljLW9wZW4t/aGFuZC1yZWFjaGlu/Zy11cHdhcmQtdHJh/bnNwYXJlbnQtb3Jp/Z2luYWwtcG5nLnBu/Zw" style={{
            width:'100px'}} onClick={()=>{
              setState("Paper")
               let computerChoice = handleChange();

  handleRes("Paper", computerChoice);
            }
            } />
          <img src="https://imgs.search.brave.com/X7BJe69YK6m1tjg-vlIIUep82xjB-rjyShOSiXSJYoQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDMv/MjU2Lzg2NS9zbWFs/bC9oYW5kLWRyYXdu/LXBlYWNlLWhhbmQt/ZW1vamktc3RpY2tl/ci1mcmVlLXZlY3Rv/ci5qcGc" alt="" style={{
            width:'100px'}} onClick={()=>{
            setState("Scissor")
                let computerChoice = handleChange();

  handleRes("Scissor", computerChoice);
            }
            } />
          </div>
          <div style={{textAlign:"center"}}>{Result}</div>
          <br></br>
          <div style={{textAlign:"center"}}>
          <button onClick={handleReset} >Reset</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
