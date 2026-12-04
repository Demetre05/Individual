export default function SecondSec() {
  return (
    <div id='second-sec'>
        <h1 className="bl" id="hd3">Summary</h1>

        <div id='results'>
            <div className='result result1'>
                <div>
                    <img src="icon-reaction.svg"/>
                    <p>Reaction</p>
                </div>
                <p className="bl">80 <b>/ 100</b></p>
            </div>
            <div className='result result2'>
                <div>
                    <img src="icon-memory.svg"/>
                    <p>Memory</p>
                </div>
                <p className="bl">92 <b>/ 100</b></p>
            </div>
            <div className='result result3'>
                <div>
                    <img src="icon-verbal.svg"/>
                    <p>Verbal</p>
                </div>
                <p className="bl">61 <b>/ 100</b></p>
            </div>
            <div className='result result4'>
                <div>
                    <img src="icon-visual.svg"/>
                    <p>Visual</p>
                </div>
                <p className="bl">72 <b>/ 100</b></p>
            </div>
        </div>

        <button className="wt">Continue</button>
    </div>
  )
}