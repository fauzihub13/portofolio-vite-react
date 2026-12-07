export default function Container({ children }) {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10 py-7 lg:py-12">
      <div className="flex flex-col lg:flex-row lg:items-start gap-7 lg:gap-10">
        {children}
      </div>
    </div>
  );
}
