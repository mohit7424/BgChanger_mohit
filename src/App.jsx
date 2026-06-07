import React from 'react';
import { useState } from 'react';

function App() {
  const [color, setcolor] = React.useState("");
  return (

    <div className="w-full h-screen duration-200"
     style={{backgroundColor: color}}
     >
     <h1></h1>
      <div className="fixed flex  flex-wrap justify-center 
      bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 
        shadow-lg bg-white px-3 py-2  rounded-2xl">
      ⁡⁣⁢⁢  ⁡⁢⁢⁢ { /* creating button*/}⁡
          <button 
          onClick={()=> setcolor("red")}
          className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "red"}}
          >Red</button>
           <button 
           onClick={()=> setcolor("blue")}
           className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "blue"}}
          >Blue</button>
           <button 
           onClick={()=> setcolor("yellow")}
           className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "yellow"}}
          >yellow</button>
           <button 
            onClick={()=> setcolor("green")}
           className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "green"}}
          >green</button>
           <button 
           onClick={()=> setcolor("black")}
           className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "black"}}
          >black</button>
           <button 
            onClick={()=> setcolor("white")}
           className="outline-none  px-4 py-1 rounded-full
           text-black shadow-lg"
          style={{backgroundColor: "white"}}
          >white</button>
          <button 
            onClick={()=> setcolor("lavender")}
           className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "lavender"}}
          >lavender</button>
           <button 
           onClick={()=> setcolor("pink")}  
           className="outline-none  px-4 py-1 rounded-full
           text-white shadow-lg"
          style={{backgroundColor: "pink"}}
          >pink</button>
        </div>
      </div>
    </div>
  );
}

export default App;
