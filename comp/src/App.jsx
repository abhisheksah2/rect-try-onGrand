import card1 from './compt/card1'
let m=prompt("enter for m")
const App = () => {
  return (
    <div>
      {card1(m)}
      {card1(m)}
      {card1(m)}
      {card1(m)}
    </div>
  )
}

export default App