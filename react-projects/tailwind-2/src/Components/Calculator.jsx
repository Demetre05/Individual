export default function Calculator() {
  return (
    <div className="w-[311px] h-[222px] flex flex-col justify-center items-center border-t-[3.55px] border-solid border-[rgba(84,158,242,1)] rounded-[8px] shadow-[0_15px_30px_-11px_rgba(131,166,210,0.5)] xl:w-[350px] xl:h-[250px] xl:border-t-[4px]">
        <h1 className="bld text-[20px] w-[254px] xl:w-[286px] xl:mb-[6px]">Calculator</h1>
        <p className="lgt text-[13px] w-[254px] xl:w-[286px] xl:leading-[23px]">Uses data from past projects to provide better delivery estimates</p>
        <img src="icon-calculator.svg" className="flex self-end mr-[28px] mt-[33px] xl:mr-[32px] xl:mt-[40px]"/>
    </div>
  )
}
