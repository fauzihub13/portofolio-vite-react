export default function Stamp() {
  return (
    <footer className="w-full border-t border-white/12 bg-[#121110]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="type-label-md text-[#f6f6f6]">Fauzi Adi Saputra</p>
          <p className="type-code-sm text-[#9ca3af]">
            Certified Mobile Apps Developer | Bogor, West Java
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/fauzihub13"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ops-tertiary text-[#9ca3af]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/fauziaditra/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ops-tertiary text-[#9ca3af]"
          >
            LinkedIn
          </a>
          <a
            href="mailto:fauzisaputra.it@gmail.com"
            className="btn-ops-tertiary text-[#9ca3af]"
          >
            Email
          </a>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border border-white/14 bg-[#1c1c1c]">
          <span className="type-code-sm text-[#9ca3af]">Made with React Js</span>
          <img
            src="/icons/tech/react.svg"
            loading="lazy"
            alt="React"
            height={16}
            width={16}
          />
        </div>
      </div>
    </footer>
  );
}
