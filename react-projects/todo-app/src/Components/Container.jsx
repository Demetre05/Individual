export default function Container({ tasks, setTasks, all, setAll, active, setActive, completed, setCompleted }) {
  const comFunc = (i) => {
    setCompleted(completed.includes(i) ? completed.filter(item => item !== i) : [...completed, i]);
  }
  return (
    <>
      <div id="tnm">
        <div id="todos">
          {tasks ? (tasks.map((t, i) => (
            <div key={i+1} className="todo" id={"t"+(i+1)}>
              <div style={{background: completed.includes(i) ? "linear-gradient(rgba(85, 221, 255, 1), rgba(192, 88, 243, 1))" : "white"}}
              onClick={() => comFunc(i)} className="i1" id={"t"+i+1+"-i1"}>
                {completed.includes(i) && (<img src="icon-check.svg"/>)}
              </div>
              <div className="t-cont"><p>{t}</p></div>
              <img src="icon-cross.svg" className="i2" id={"t"+(i+1)+"-i2"}/>
            </div>
          ))) : ""}
        </div>
        <div id="mng-info">
          <div>{tasks.length ? tasks.length : "No"} {tasks.length === 1 ? "item" : "items"} left</div>
          <div id="dsp1">
            <p onClick={() => setTasks([...all])}>All</p>
            <p onClick={() => setTasks([...active])}>Active</p>
            <p onClick={() => setTasks([...completed])}>Completed</p>
          </div>
          <div>Clear Completed</div>
        </div>
      </div>
      <div id="dsp2">
        <p onClick={() => setTasks([...all])}>All</p>
        <p onClick={() => setTasks([...active])}>Active</p>
        <p onClick={() => setTasks([...completed])}>Completed</p>
      </div>
      <p id="lp">Drag and drop to reorder list</p>
    </>
  )
}