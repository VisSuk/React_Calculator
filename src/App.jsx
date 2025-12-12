
import { useState } from 'react'
import './App.css'

function App() {
  
  const [input, setInput] = useState("")
  // console.log(input)
  const handleExpression = (key) => {
    setInput(input + key)
  }

  const handleClear = () => {
    setInput("")
  }

  const handleEvaluate = () => {
    // console.log(`Input before evalution: ${input}`)
    let result = eval(input)
    // console.log(result)
    // console.log(`Answer after evaluation: ${result}`)
    if(isNaN(result) || result === Infinity  || result === -Infinity){
      setInput("Division by 0 is not allowed")
      setTimeout(()=>{
        handleClear()
      },750)
      return
    } else{
    setInput(result)
    }
  }


  return (
    <>
      <div className='h-screen w-full md:grid grid-cols-3'>
        <div></div>
        <div className='flex flex-col justify-center items-center'>
          <h1 className='text-4xl mb-3'>Calculator</h1>
          
          <div className='border-3 rounded-xl bg-gray-200 w-full px-2 py-7'>

            <div className='display flex justify-center p-3 mb-4'>
              <input value={input} className='border-2 bg-green-200 rounded-xl w-full p-3 mx-6 text-end text-2xl font-semibold' type="text"/>
            </div>


            <div className='keys grid grid-cols-4 p-3'>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"1"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)}>1</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"2"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >2</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"3"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >3</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"+"} className="operator  w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >+</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"4"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >4</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"5"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >5</button>
                </div>
                <div  className='flex justify-center items-center'>
                  <button type='button' value={"6"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >6</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"-"} className="operator  w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >-</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"7"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >7</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"8"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >8</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"9"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >9</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"*"} className="operator  w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >X</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"."} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >.</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"0"} className=" w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >0</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' className=" w-3/5 p-3 mb-4" onClick={handleEvaluate} >=</button>
                </div>
                <div className='flex justify-center items-center'>
                  <button type='button' value={"/"} className="operator  w-3/5 p-3 mb-4" onClick={(e)=>handleExpression(e.target.value)} >/</button>
                </div>
                <div></div>
                <div className='flex justify-center items-center'>
                   <button type='button' className="clear  w-3/4 p-3 mb-4" onClick={handleClear} >Clear</button>
                </div>
                <div></div>

            </div>
          </div>
        </div>
        <div></div>
      </div>
      
    </>
  )
}

export default App
