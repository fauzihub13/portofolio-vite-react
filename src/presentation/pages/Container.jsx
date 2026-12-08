import InteractiveNoiseCanvas from "../components/InteractiveNoiseCanvas";

export default function Container({ children }) {
  return (
    <div className="inngest-grain min-h-screen flex flex-col text-[#f6f6f6]">
      <InteractiveNoiseCanvas />
      <div className="relative z-10 flex flex-col flex-1">{children}</div>
    </div>
  );
}
