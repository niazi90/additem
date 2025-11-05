import { useState } from "react";

import Additems from "./components/additems/Additem";
import List from "./components/list/List";

export default function App() {
  const[item,setItem]=useState(["item1","item2","item3",])

   const addHandler =(data)=>{
  setItem([...item,data]);
  console.log(data);
 }
  return (
    <>
   
  <Additems onAdd ={addHandler} />
      <List arr={item}/>
    </>
  );

}