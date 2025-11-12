import { useEffect } from "react"

function App() {
useEffect(() => {
  fetch("http://localhost:5002/")
  .then(response => response.json())
  .then(data => console.log(data))}, []) 

  return (
    <>
     Hello
    </>
  )
}

export default App
