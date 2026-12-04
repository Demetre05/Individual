export default function Rating({ count, setCount, setSub }) {
  const render = () => {
    if (count !== 0) {
      setSub(true);
    }
  };

  return (
    <div className="container container1">
      <div id="min-container">
        <div id="img-div">
          <img src="icon-star.svg" />
        </div>
        <h1 className="wt" id="hd1">
          How did we do?
        </h1>
        <p>
          Please let us know how we did with your support request. All feedback
          is appreciated to help us improve our offering!
        </p>
        <div id="nums">
          {[1, 2, 3, 4, 5].map((item, i) => (
            <div key={i + 1} onClick={() => setCount(item)}>
              {item}
            </div>
          ))}
        </div>
        <button onClick={render} className="wt">
          SUBMIT
        </button>
      </div>
    </div>
  );
}
