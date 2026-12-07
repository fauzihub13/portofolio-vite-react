export default function Stamp() {
  return (
    <div className="flex items-center justify-between px-4 py-3 border border-[#262b33] rounded-[8px] bg-[#121212]">
      <span className="type-label-sm text-[#8a8a8a]">Made with React Js</span>
      <img
        src="/icons/react.png"
        loading="lazy"
        alt="React"
        height={18}
        width={18}
        className="w-[18px] h-[18px] object-contain opacity-90"
      />
    </div>
  );
}
