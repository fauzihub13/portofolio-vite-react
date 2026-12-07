import DownloadCV from "./DownloadCV";
import ProfileButton from "./ProfileButton";
import ProfileCard from "./ProfileCard";
import Stamp from "./Stamp";

export default function Sidebar() {
  return (
    <aside
      aria-label="Profile and contact information"
      className="flex flex-col gap-4 w-full lg:w-[296px] lg:shrink-0 lg:sticky lg:top-8"
    >
      {/* Profile Card */}
      <ProfileCard />

      {/* Contact Links */}
      <div className="grid grid-cols-3 gap-2.5">
        <ProfileButton
          imagePath="/icons/github.png"
          label="GitHub"
          goTo="https://github.com/fauzihub13"
          external
        />
        <ProfileButton
          imagePath="/icons/linkedin.png"
          label="LinkedIn"
          goTo="https://www.linkedin.com/in/fauziaditra/"
          external
        />
        <ProfileButton
          imagePath="/icons/gmail.png"
          label="Email"
          goTo="mailto:fauzisaputra.it@gmail.com"
        />
      </div>

      {/* Download CV */}
      <DownloadCV />

      {/* Editorial Colophon Stamp */}
      <Stamp />
    </aside>
  );
}
