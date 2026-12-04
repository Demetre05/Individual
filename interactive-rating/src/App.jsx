import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [sub, setSub] = useState(false);

  const render = () => {
    if (count !== 0) {
      setSub(true);
    }
  };
  console.log(sub);

  return (
    <>
      {sub ? (
        <div className="container container2">
          <img src="illustration-thank-you.svg" />
          <p id="cnt">You selected {count} out of 5</p>
          <h1 className="wt" id="tnk">Thank you!</h1>
          <p>
            We appreciate you taking the time to give a rating. If you ever need
            more support, don't hesitate to get in touch!
          </p>
        </div>
      ) : (
        <div className="container container1">
          <div id="min-container">
            <div id="img-div"><img src="icon-star.svg"/></div>
            <h1 className="wt" id="hd1">How did we do?</h1>
            <p>
              Please let us know how we did with your support request. All
              feedback is appreciated to help us improve our offering!
            </p>
            <div id="nums">
              <div onClick={() => setCount(1)}>1</div>
              <div onClick={() => setCount(2)}>2</div>
              <div onClick={() => setCount(3)}>3</div>
              <div onClick={() => setCount(4)}>4</div>
              <div onClick={() => setCount(5)}>5</div>
            </div>
            <button onClick={render} className="wt">SUBMIT</button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;