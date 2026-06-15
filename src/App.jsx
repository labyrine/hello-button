import { useState } from 'react'

const Button = (props) => (
  <button onClick={props.onClick}>
    {props.text}
  </button>
)

const App = () => {
  const greetings = [
    'Hello',
    'Hi',
    'Nice to meet you!'
  ]
  
  const [selected, setSelected] = useState(0)
  const [votes, addVote] = useState(Array(greetings.length).fill(0))
  const [most, setMost] = useState(0)
  
  const handleClick = () => {
    const x = Math.floor((Math.random() * greetings.length));
    setSelected(x)
  }
  
  return (
    <div>
      <h1>Press button to see different greeting! </h1>
      <p>{greetings[selected]}</p>
      <Button onClick={() => handleClick()} text="next greeting" />

    </div>
  )
}

export default App