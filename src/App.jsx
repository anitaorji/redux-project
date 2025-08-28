import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from './stores/Store'
import store from './stores/Store'

function App() {
  //Read what is contained in count from the store.
  const count = useSelector((state) => state.counter.count)

  store.subscribe(() => console.log(store.getState()))
  //change the value of count in the store.
  const dispatch = useDispatch()
  return (
    <>
      <div><h1>{count}</h1></div>
      <button onClick={() => {
        dispatch(increment())
      }}>Increment</button> 
      <button onClick={() => {
        dispatch(decrement())
      }}>Decrement</button>
      <button onClick={() => {
        dispatch(reset())
      }}>Reset</button>
    </>
  )
}

export default App
