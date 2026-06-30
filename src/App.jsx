import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
     const name="Rushikesh"
     const num1=10
     const num2=3
      let digit=35124
     
     const digitCount = ()=>{
     let count=0
      while(digit>0){
            count++;
            digit=Math.floor(digit/=10);
      }
      return count;
     }
  return (
    <>
    <br></br>
      <center>Welcome...{name}</center>
      <br />
      <center>sum = {num1 + num2}</center>
      <center>diff = {num1 - num2}</center>
      <center>mul = {num1 * num2}</center>
      <center>div = {num1 / num2}</center>
      <br></br>
      <center>Digit = {digit}</center>
      <center>Count Of Digits= {digitCount()}</center>
    </>
  )
}

export default App
