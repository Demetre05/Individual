export default function Summary() {
  return (
    <div className="w-[315px] xl:max-w-[288px]">
      <p className="text-[rgba(48,59,89,1)] text-[18px] font-[700] xl:text-[24px]">Summary</p>
      <div className="flex flex-col gap-[16px] py-[24px] xl:mt-[4px] xl:mb-[17px]">
        <div className="w-[100%] h-[56px] flex items-center justify-between bg-[rgba(255,85,85,1)]/5 px-[16px] rounded-[12px]">
          <div className="flex gap-[12px]">
            <img src="icon-reaction.svg" />
            <p className="font-[500] text-[rgba(255,85,85,1)]">Reaction</p>
          </div>
          <p className="text-[rgba(48,59,89,1)]/50 font-[700]">
            <b className="text-[rgba(48,59,89,1)]">80</b> / 100
          </p>
        </div>
        <div className="w-[100%] h-[56px] flex items-center justify-between bg-[rgba(255,178,30,1)]/5 px-[16px] rounded-[12px]">
          <div className="flex gap-[12px]">
            <img src="icon-memory.svg" />
            <p className="font-[500] text-[rgba(255,178,30,1)]">Memory</p>
          </div>
          <p className="text-[rgba(48,59,89,1)]/50 font-[700]">
            <b className="text-[rgba(48,59,89,1)]">92</b> / 100
          </p>
        </div>
        <div className="w-[100%] h-[56px] flex items-center justify-between bg-[rgba(0,187,143,1)]/5 px-[16px] rounded-[12px]">
          <div className="flex gap-[12px]">
            <img src="icon-verbal.svg" />
            <p className="font-[500] text-[rgba(0,187,143,1)]">Verbal</p>
          </div>
          <p className="text-[rgba(48,59,89,1)]/50 font-[700]">
            <b className="text-[rgba(48,59,89,1)]">61</b> / 100
          </p>
        </div>
        <div className="w-[100%] h-[56px] flex items-center justify-between bg-[rgba(17,37,214,1)]/5 px-[16px] rounded-[12px]">
          <div className="flex gap-[12px]">
            <img src="icon-visual.svg" />
            <p className="font-[500] text-[rgba(17,37,214,1)]">Visual</p>
          </div>
          <p className="text-[rgba(48,59,89,1)]/50 font-[700]">
            <b className="text-[rgba(48,59,89,1)]">73</b> / 100
          </p>
        </div>
      </div>
      <button className="border-none w-[100%] h-[56px] text-white text-[18px] font-[700] flex justify-center items-center rounded-[128px] bg-[linear-gradient(to_bottom,rgba(119,85,255,1),rgba(105,67,255,1),rgba(47,44,233,1))]">
        Continue
      </button>
    </div>
  );
}
