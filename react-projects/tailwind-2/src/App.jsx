import Calculator from "./Components/Calculator"
import Karma from "./Components/Karma"
import Supervisor from "./Components/Supervisor"
import TeamBuilder from "./Components/TeamBuilder"
import Title from "./Components/Title"

function App() {
  return (
    <>
      <Title />
      <div className="flex flex-col items-center gap-[25px] xl:flex-row xl:gap-[30px]">
        <Supervisor />
        <div className="flex flex-col gap-[25px] xl:gap-[30px]">
          <TeamBuilder />
          <Karma />
        </div>
        <Calculator />
      </div>
    </>
  )
}

export default App