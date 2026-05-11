export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase">
          Open-Source Hardware
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          The Marketplace for{" "}
          <span className="text-[#58a6ff]">Open-Source Laptop Components</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Browse motherboards, cases, keyboards, and more — all open-source. Check compatibility, read assembly guides, and connect directly with hardware makers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Full Access — $19/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⚙️", title: "Compatibility Checker", desc: "Instantly verify that components work together before you buy or build." },
            { icon: "📐", title: "Assembly Guides", desc: "Step-by-step documentation from the makers themselves, always up to date." },
            { icon: "🔩", title: "Maker Listings", desc: "Discover open-source parts from independent hardware makers worldwide." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-xs font-bold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Access</div>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to build open-source laptops</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Full component catalog with specs",
              "Compatibility matrix checker",
              "Premium assembly guides & schematics",
              "Direct maker contact & support",
              "Early access to new components",
              "Community forum access"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Building Today
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No lock-in.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "What kinds of components are listed?",
              a: "Motherboards, laptop cases, keyboards, trackpads, displays, batteries, and more — all open-source and documented by their makers."
            },
            {
              q: "How does the compatibility checker work?",
              a: "Select components from the catalog and our checker cross-references specs, form factors, and connector types to flag any conflicts before you commit."
            },
            {
              q: "Can I list my own open-source components?",
              a: "Yes. Pro subscribers can submit components with specs, schematics, and assembly notes. Listings are reviewed and published within 48 hours."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} OpenLaptop Parts. Built for open-source hardware makers.
      </footer>
    </main>
  );
}
