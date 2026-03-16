import { useState } from "react"

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const[sixes,setSixes]=useState(0)
  const handleSingle = () => {
    const newRuns = runs + 1;
    setRuns(newRuns);
  }

  const handleFour = () => {
    const newRuns = runs + 4;
    setRuns(newRuns);
  }
  const handleSix = () => {
    const newRuns = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes)
    setRuns(newRuns);
  }
  return(
    <div>
      <h3>Player:Bangla Batsman</h3>
      <p><small>Six:{sixes }</small></p>
      {
        runs>50&&<p>Your Score:50</p>
      }
      <h1>Score:{runs}</h1>
      <button onClick={handleSingle}>Singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  )
}