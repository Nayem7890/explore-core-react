import Batsman from './batsman';
import './App.css'
import ToDo from './Todo';

function App() {
  
   function handleClick(num){
    const newNUmber = num+5;
    alert(newNUmber)
   }
  return (
    <>
      <Batsman></Batsman>
      <button onClick={()=> handleClick(10)}>Click Me</button>
    </>
  )
}



export default App
