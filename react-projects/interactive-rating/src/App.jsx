import { useState } from "react";
import "./App.css";
import Result from "./Components/Result";
import Rating from "./Components/Rating";

function App() {
  const [count, setCount] = useState(0);
  const [sub, setSub] = useState(false);

  return (
    <>
      {sub ? (
        <Result count={count}/>
      ) : (
        <Rating count={count} setCount={setCount} setSub={setSub}/>
      )}
    </>
  );
}

export default App;