export default function Input({ val, setVal, setAll, active, setActive }) {
  const inputFunc = () => {
    if (val && active.findIndex((t) => val === t) === -1) {
      setAll((ts) => [...ts, val]);
      setActive((ts) => [...ts, val]);
    }
  };
  return (
    <>
      <div id="imgs">
        <img src="/TODO.png" />
        <img src="icon-moon.svg" />
      </div>
      <form>
        <input type="text" placeholder="Create a new todo…" required />
        <button
          className="i1"
          id="btn"
          onClick={(event) => {
            event.preventDefault();
            setVal(document.querySelector("input").value);
            inputFunc();
          }}
        ></button>
      </form>
    </>
  );
}
