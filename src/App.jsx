import React,{useState} from 'react'
import "./App.css"

const App = () => {
  let [index,setIndex]=useState(0)
  let storage=[{name:"Royal Enfield" ,pic:"./bike4.jpg"},
    {name:"KTM Yellow Bike" ,pic:"./bike2.jpg"},
    {name:"Bullet" ,pic:"./bike3.jpg"},
    {name:"Royal Enfield" ,pic:"./bike4.jpg"},
    {name:"Yamaha YZ Dirt Bike" ,pic:"./bike5.jpg"}
  ]
  
  console.log(index);
  function nextClick(){
    setIndex(index+1)
    if(storage.length-1==index){
      setIndex(0)
    }
  }
  function preClick(){
    setIndex(index-1)
    if(index<=0){
      setIndex(storage.length-1)
    }
  }
  return (
    <div className='cont'>
      <div>
        <h1>{storage[index].name}</h1>
        <img src={storage[index].pic} alt="" />
        <button className='pre'onClick={preClick}> Previous </button>
        <button className='next' onClick={nextClick}> Next </button>
      </div>
    </div>
  )
}
export default App
