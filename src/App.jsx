// import React, { Component } from 'react'


// //const App=()=>{
//   // return(
//   //   <h2> Functional Arrow Component </h2>
//   // )
// function header(){
//   return<h1> MY BLOG</h1>
// }
// function footer(){
//   return <h3> Copyright @ 2024 </h3>
// }
// function App(){
//   return(
//     <div>
//     <header/>
//     <p> WELCOME TO MY BLOG</p>
//     <footer/>
//     </div>
//   );
// }
// export default App;
// 
import React,{useState,useEffect}  from 'react'

function App(){
   const[count, SetCount]=useState(0);
   const[user, SetUser]=useState("");
   
   useEffect(()=>console.log("useEffect called"),[count]);
  return(
   
    <div>
      <h2> WELCOME TO MY APP</h2>
      <center>

      <input type="text" placeholder="username"/> 
      </center>
      
      <p>YOU CLICKED {count} number of times</p>
      <button onClick={()=>SetCount(count+1)}>CLICK HERE</button>

    </div>
  )
}
export default App;
    
