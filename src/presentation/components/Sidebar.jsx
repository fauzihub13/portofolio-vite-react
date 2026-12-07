import runtimeSignalAnimation from "../../assets/lottie/runtime-signal.json";
import DownloadCV from "./DownloadCV";
import LottiePlayer from "./LottiePlayer";
import ProfileButton from "./ProfileButton";
import ProfileCard from "./ProfileCard";
import SpotlightCard from "./SpotlightCard";
import Stamp from "./Stamp";

export default function Sidebar() {
  return (
    <aside
      className="w-full lg:w-[296px] lg:shrink-0 lg:sticky lg:top-24 flex flex-col gap-4"
      aria-label="Profile identity and contact links"
    >
      <SpotlightCard className="os-surface-panel p-5 flex flex-col gap-5">
        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-[#374151]">
          <span className="type-overline text-[#8a8a8a]">IDENTITY.CFG</span>
          <span className="os-chip py-0.5 pl-1.5 pr-2.5">
            <LottiePlayer
              animationData={runtimeSignalAnimation}
              className="w-4 h-4 shrink-0"
              ariaLabel="Status ready"
            />
            READY
          </span>
        </div>

        {/* Profile Card */}
        <div className="relative z-10">
          <ProfileCard />
        </div>

        {/* Contact Links */}
        <div className="relative z-10 grid grid-cols-3 gap-2">
          <ProfileButton
            imagePath="/icons/github.png"
            goTo="https://github.com/fauzihub13"
            label="GitHub"
            invertOnDark
          />
          <ProfileButton
            imagePath="/icons/linkedin.png"
            goTo="https://www.linkedin.com/in/fauziaditra/"
            label="LinkedIn"
          />
          <ProfileButton
            imagePath="/icons/gmail.png"
            goTo="mailto:fauzisaputra.it@gmail.com"
            label="Email"
            isExternal={false}
          />
        </div>

        {/* Download CV */}
        <div className="relative z-10">
          <DownloadCV />
        </div>
      </SpotlightCard>

      {/* Runtime stack attribution */}
      <Stamp />
    </aside>
  );
}
