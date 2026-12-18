import { useState } from "react";
import data from "./data.json";

function App() {
  const [arr, setArr] = useState(data);

  const delFunc = (item) => {
    const newArr = arr.filter((a) => a.id !== item.id);
    setArr([...newArr]);
  };

  return (
    <>
      {arr.map((a) => (
        <div className="flex flex-col bg-green-900" key={a.id}>
          <p className="mt-[200px] ml-[500px]">{a.name}</p>
          <p>{a.age}</p>
          <button onClick={() => delFunc(a)}>Delete</button>
        </div>
      ))}
    </>
  );
}

export default App;
