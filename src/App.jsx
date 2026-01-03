
import styles from './App.module.css'
import Display from './components/Display'
import Button from './components/Button'
import { useState } from 'react'

function App() {
  const [initialValue, setinitialValue]= useState("")
  const onButtonClick =(event)=>{
let button= event.target.innerHTML;
    if(button === "C"){
        setinitialValue("")
      } 
   else if(button === "=") {
  const result = eval(initialValue);
  setinitialValue(result);
 } 
 else{const newDisplayValue = initialValue + button ;
   setinitialValue(newDisplayValue)}
   
  }
  return<>
  <center><div 
  className={styles.container} >
   <Display prop1 ={initialValue}></Display>
    <Button prop2 ={onButtonClick}></Button>
  
  </div></center>
   </> 
}

export default App
