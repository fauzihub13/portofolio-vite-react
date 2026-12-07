import DownloadCV from "./DownloadCV";
import ProfileButton from "./ProfileButton";
import ProfileCard from "./ProfileCard";
import Stamp from "./Stamp";

export default function Sidebar() {
  return (
    <aside
      className="w-full lg:w-[296px] lg:shrink-0 lg:sticky lg:top-24 flex flex-col gap-4"
      aria-label="Profile identity and contact links"
    >
      <div className="os-surface-panel p-5 flex flex-col gap-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#374151]">
          <span className="type-overline text-[#8a8a8a]">IDENTITY.CFG</span>
          <span className="os-chip">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#34e3a0]"
              aria-hidden="true"
            />
            READY
          </span>
        </div>

        {/* Profile Card */}
        <ProfileCard />

        {/* Contact Links */}
        <div className="grid grid-cols-3 gap-2">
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
        <DownloadCV />
      </div>

      {/* Runtime stack attribution */}
      <Stamp />
    </aside>
  );
}
