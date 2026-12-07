export default function ProfileCard() {
  return (
    <div className="flex flex-row sm:flex-row lg:flex-col items-center lg:items-start gap-4">
      <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-full lg:h-auto lg:aspect-square max-w-[240px] border border-[#374151] rounded-[4px] overflow-hidden bg-[#121212]">
        <img
          src="/images/profile.JPG"
          alt="Fauzi Adi Saputra"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      <div className="min-w-0 flex-1 lg:w-full">
        <h2 className="font-display text-[22px] font-light leading-[26px] text-[#ededed]">
          Fauzi Adi Saputra
        </h2>
        <p className="type-body-sm text-[#8a8a8a] mt-1.5">
          Certified Mobile Apps Developer | Flutter Enthusiast
        </p>
        <div className="mt-3 pt-3 border-t border-[#262b33] flex items-center gap-2">
          <span className="type-label-sm text-[#8a8a8a]">LOC</span>
          <span className="type-body-sm text-[#ededed]">Bogor, West Java</span>
        </div>
      </div>
    </div>
  );
}
