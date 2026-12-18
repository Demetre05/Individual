import { useState } from "react";
import "./App.css";
import Input from "./Components/Input";
import Container from "./Components/Container";

function App() {
  const [val, setVal] = useState("");
  const [tasks, setTasks] = useState([]);
  const [all, setAll] = useState([]);
  const [active, setActive] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [checked, setChecked] = useState([]);

  return (
    <>
      <Input val={val} setVal={setVal} setAll={setAll} active={active} setActive={setActive} />
      <Container
        tasks={tasks}
        setTasks={setTasks}
        all={all}
        setAll={setAll}
        active={active}
        setActive={setActive}
        completed={completed}
        setCompleted={setCompleted}
        checked={checked}
        setChecked={setChecked}
      />
    </>
  );
}

export default App;
