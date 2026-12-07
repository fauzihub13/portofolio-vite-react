export default function ProfileCard() {
  return (
    <div className="w-full flex flex-col gap-5">
      {/* Compact Identity Strip */}
      <div className="flex items-center gap-4 pb-4 border-b border-white/12">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[6px] border border-white/15 bg-[#1c1c1c] overflow-hidden shrink-0">
          <img
            src="/images/profile.JPG"
            loading="lazy"
            className="w-full h-full object-cover object-top"
            height={64}
            width={64}
            alt="Fauzi Adi Saputra"
          />
        </div>
        <div className="min-w-0">
          <p className="type-headline-sm text-[#f6f6f6] truncate">
            Fauzi Adi Saputra
          </p>
          <p className="type-body-sm text-[#9ca3af] mt-0.5">
            Certified Mobile Apps Developer | Flutter Enthusiast
          </p>
          <p className="type-code-sm text-[#f65c4f] mt-1">
            Bogor, West Java
          </p>
        </div>
      </div>

      {/* Floating Inngest-Style Step Execution Code Trace */}
      <div className="type-code-md text-[#9ca3af] select-text">
        {/* Import Line */}
        <div className="leading-6 break-words">
          <span className="text-[#9ca3af]">import</span>{" "}
          <span className="text-[#f6f6f6]">{"{"}</span>{" "}
          <span className="text-[#4ade80]">Flutter, CleanArch, MVVM</span>{" "}
          <span className="text-[#f6f6f6]">{"}"}</span>{" "}
          <span className="text-[#9ca3af]">from</span>{" "}
          <span className="text-[#d4d4d8]">&quot;./mobile-core&quot;</span>
        </div>

        {/* Function Signature */}
        <div className="mt-3 leading-6">
          <div>
            <span className="text-[#9ca3af]">export default</span>{" "}
            <span className="text-[#f6f6f6]">portfolio.createEngineer(</span>
          </div>
          <div className="pl-3">
            <span className="text-[#f6f6f6]">{"{"}</span>{" "}
            <span className="text-[#9ca3af]">id:</span>{" "}
            <span className="text-[#d4d4d8]">&quot;fauzi-adi-saputra&quot;</span>,{" "}
            <span className="text-[#9ca3af]">base:</span>{" "}
            <span className="text-[#d4d4d8]">&quot;Bogor, West Java&quot;</span>{" "}
            <span className="text-[#f6f6f6]">{"}"}</span>,
          </div>
          <div className="pl-3">
            <span className="text-[#9ca3af]">async</span>{" "}
            <span className="text-[#f6f6f6]">({"{"}</span>{" "}
            <span className="text-[#d4d4d8]">step</span>{" "}
            <span className="text-[#f6f6f6]">{"}"}) =&gt; {"{"}</span>
          </div>
        </div>

        {/* Step 1: Completed (Green Bracket + Pill) */}
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <div className="sm:w-36 sm:text-right shrink-0">
            <span className="ops-chip-success whitespace-nowrap">
              COMPLETED · IPB
            </span>
          </div>
          <div className="flex-1 pl-3.5 py-2 border-l-2 border-[#4ade80] rounded-l-[6px] leading-6">
            <div>
              <span className="text-[#9ca3af]">const</span>{" "}
              <span className="text-[#d4d4d8]">foundation</span>{" "}
              <span className="text-[#9ca3af]">= await</span>{" "}
              <span className="text-[#f65c4f] font-medium">step.run</span>
              <span className="text-[#f6f6f6]">(</span>
            </div>
            <div className="pl-3 text-[#d4d4d8]">
              &quot;software-engineering&quot;,
            </div>
            <div className="pl-3">
              <span className="text-[#9ca3af]">() =&gt;</span>{" "}
              <span className="text-[#60a5fa]">IPBUniversity</span>
              <span className="text-[#f6f6f6]">(</span>
              <span className="text-[#d4d4d8]">[MVVM, CleanArch]</span>
              <span className="text-[#f6f6f6]">)</span>
            </div>
            <div className="text-[#f6f6f6]">);</div>
          </div>
        </div>

        {/* Step 2: Active Coral Highlight Panel + Bracket */}
        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <div className="sm:w-36 sm:text-right shrink-0">
            <span className="ops-chip whitespace-nowrap">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#f65c4f]"
              />
              ACTIVE
            </span>
          </div>
          <div className="flex-1 pl-3.5 pr-3 py-2.5 border-l-2 border-[#f65c4f] bg-[#f65c4f]/14 rounded-[6px] leading-6">
            <div>
              <span className="text-[#9ca3af]">const</span>{" "}
              <span className="text-[#f6f6f6]">mobileApps</span>{" "}
              <span className="text-[#9ca3af]">= await</span>{" "}
              <span className="text-[#f65c4f] font-medium">step.run</span>
              <span className="text-[#f6f6f6]">(</span>
            </div>
            <div className="pl-3 text-[#f6f6f6]">
              &quot;flutter-production&quot;,
            </div>
            <div className="pl-3">
              <span className="text-[#9ca3af]">() =&gt;</span>{" "}
              <span className="text-[#60a5fa]">Flutter</span>
              <span className="text-[#f6f6f6]">(</span>
              <span className="text-[#f6f6f6]">
                [&quot;BLoC&quot;, &quot;GetX&quot;, &quot;Riverpod&quot;]
              </span>
              <span className="text-[#f6f6f6]">)</span>
            </div>
            <div className="text-[#f6f6f6]">);</div>
          </div>
        </div>

        {/* Step 3: Integrations */}
        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <div className="hidden sm:block sm:w-36 shrink-0" aria-hidden="true" />
          <div className="flex-1 pl-3.5 py-1.5 border-l border-white/15 leading-6">
            <div>
              <span className="text-[#9ca3af]">return await</span>{" "}
              <span className="text-[#f65c4f] font-medium">step.run</span>
              <span className="text-[#f6f6f6]">(</span>
            </div>
            <div className="pl-3 text-[#d4d4d8]">
              &quot;api-firebase-ml-maps&quot;,
            </div>
            <div className="pl-3">
              <span className="text-[#9ca3af]">() =&gt;</span>{" "}
              <span className="text-[#60a5fa]">integrate</span>
              <span className="text-[#f6f6f6]">(</span>
              <span className="text-[#d4d4d8]">
                [&quot;Firebase&quot;, &quot;OSM&quot;, &quot;TFLite&quot;]
              </span>
              <span className="text-[#f6f6f6]">)</span>
            </div>
            <div className="text-[#f6f6f6]">);</div>
          </div>
        </div>

        {/* Closing */}
        <div className="pl-3 leading-6 text-[#f6f6f6]">{"  },"}</div>
        <div className="leading-6 text-[#f6f6f6]">);</div>
      </div>
    </div>
  );
}
