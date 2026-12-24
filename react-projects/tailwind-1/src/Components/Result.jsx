export default function Result() {
  return (
    <div className="rounded-b-[32px] w-[100%] flex flex-col items-center bg-[linear-gradient(to_bottom,rgba(119,85,255,1),rgba(105,67,255,1),rgba(47,44,233,1))] xl:w-[368px] xl:h-[100%] xl:rounded-[32px]">
      <h1 className="my-[24px] text-[18px] text-[rgba(202,201,255,1)] font-[700] xl: text-[24px] xl: mt-[38px] xl: mb-[35px]">Your Result</h1>
      <div className="w-[140px] h-[140px] rounded-full bg-[linear-gradient(to_bottom,rgba(77,33,201,1),rgba(63,33,201,0.64),rgba(37,33,201,0),rgba(37,33,201,0))] xl:w-[200px] xl:h-[200px]">
        <h1 className="text-white text-[56px] text-center mt-[15px] font-[800] mb-[-10px] xl:text-[72px] xl:mt-[30px]">76</h1>
        <p className="text-center text-[rgba(202,201,255,1)] font-[700]">of 100</p>
      </div>
      <h1 className="mt-[24px] mb-[8px] text-white text-[24px] font-[700] xl:text-[32px]">Great</h1>
      <p className="mb-[40px] w-[260px] text-center text-[rgba(202,201,255,1)] xl:text-[18px]">
        Your performance exceed 65% of the people conducting the test here!
      </p>
    </div>
  );
}
