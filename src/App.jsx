import React, { useState } from 'react';

const Button = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>
}

const App = () => {
  const [a, setA] = useState(0)

  function increase() {
    setA(a + 1)
  }
  
  function decrease() {
    setA(a - 1)
  }
  function jumpnum() {
    setA(a+5)
  }
  function decNum() {
    setA(a-5)
  }
  return (
    <div>
     <h1>{a}</h1>
     <Button onClick={increase}> increase</Button>
     <Button onClick={decrease}> decrease</Button>
      <Button onClick={jumpnum}> jump by 5</Button>
       <Button onClick={decNum}> decrease by 5</Button>
       
    </div>
  )
}

export default App
