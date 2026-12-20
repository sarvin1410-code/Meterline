import WorkloadForm from "./components/WorkloadForm";
const features = [
  {
    number: "01",
    title: "Smart Model Selection",
    description:
      "Discover affordable AI models that match your workload quality requirements.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Intelligent Routing",
    description:
      "Route simple requests to smaller models and save on unnecessary AI spending.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Cost Optimization",
    description:
      "Find savings through prompt caching, batch pricing and better model choices.",
    icon: "◈",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D1B] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="text-2xl font-bold tracking-tight">
          meterline<span className="text-blue-400">.</span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
        </div>

        <a
          href="#analyze"
          className="rounded-lg border border-blue-400/40 px-5 py-2.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white"
        >
          Get Started →
        </a>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-24 text-center">
        <div className="absolute left-1/2 top-10 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="relative">
          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-xs font-semibold tracking-widest text-blue-300">
            ✦ INTELLIGENT AI COST OPTIMIZATION
          </span>

          <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Stop overpaying
            <br />
            for <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">AI.</span>
            <br />
            Start spending smarter.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            Analyze your LLM workload, discover better models,
            and uncover opportunities to reduce your AI costs
            without compromising quality.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#analyze"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 font-semibold shadow-lg shadow-blue-900/30 transition hover:-translate-y-1"
            >
              Calculate My Savings →
            </a>
            <a
              href="#how-it-works"
              className="rounded-xl border border-slate-700 px-8 py-4 font-semibold text-slate-300 transition hover:border-blue-400"
            >
              Explore How It Works
            </a>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            Free analysis · No login required · Results in seconds
          </p>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-12">
        <div className="rounded-2xl border border-slate-700/70 bg-gradient-to-br from-[#131E35] to-[#0D1425] p-6 shadow-2xl shadow-blue-950/30 md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">YOUR AI COST OVERVIEW</p>
              <h2 className="mt-2 text-xl font-bold">Optimization dashboard</h2>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400">
              ● Example preview
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-700 bg-[#0B1222] p-6">
              <p className="text-sm text-slate-400">Current monthly spend</p>
              <h3 className="mt-4 text-3xl font-bold">$2,400</h3>
              <p className="mt-3 text-xs text-slate-500">Illustrative example</p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-[#0B1222] p-6">
              <p className="text-sm text-slate-400">Optimized monthly spend</p>
              <h3 className="mt-4 text-3xl font-bold">$1,440</h3>
              <p className="mt-3 text-xs text-blue-400">Illustrative example</p>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6">
              <p className="text-sm text-slate-400">Potential monthly savings</p>
              <h3 className="mt-4 text-3xl font-bold text-emerald-400">$960</h3>
              <p className="mt-3 text-xs text-emerald-400">40% · Illustrative example</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-700 bg-[#0B1222] p-6">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Your optimization opportunity</p>
              <span className="text-xs text-slate-500">Example data</span>
            </div>
            <div className="mt-6 space-y-5">
              {[
                ["Model downgrade", "75%"],
                ["Prompt caching", "55%"],
                ["Batch processing", "40%"],
                ["Smart routing", "65%"],
              ].map(([name, value]) => (
                <div key={name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">{name}</span>
                    <span className="text-blue-300">{value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                      style={{ width: value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 pb-28">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest text-blue-400">
            WHY METERLINE
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Make every AI token count.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-slate-400">
            Powerful optimization tools to help you make
            smarter decisions about your AI infrastructure.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group rounded-2xl border border-slate-800 bg-[#10192B] p-8 transition hover:-translate-y-2 hover:border-blue-500/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl text-blue-400">{feature.icon}</span>
                <span className="text-sm text-slate-600">{feature.number}</span>
              </div>
              <h3 className="mt-8 text-xl font-bold">{feature.title}</h3>
              <p className="mt-4 leading-7 text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-slate-800 bg-[#0D1425] px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-semibold tracking-widest text-blue-400">
            SIMPLE PROCESS
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Optimize in three steps.
          </h2>

          <div className="mt-14 grid gap-10 text-left md:grid-cols-3">
            {[
              ["01", "Describe your workload", "Tell us which AI models you use and how much traffic you handle."],
              ["02", "Analyze your costs", "Our deterministic cost engine evaluates models and pricing opportunities."],
              ["03", "Discover your savings", "Get recommendations and a detailed optimization report."],
            ].map(([number, title, description]) => (
              <div key={number}>
                <span className="text-4xl font-bold text-blue-400">{number}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="analyze" className="px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-900/30 to-violet-900/20 p-10 md:p-16">
          <h2 className="text-3xl font-bold md:text-5xl">
            Ready to spend smarter?
          </h2>
          <p className="mt-5 text-slate-400">
            Start understanding your AI costs and discover
            where your savings opportunities are.
          </p>
          <button className="mt-9 rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-500">
            Start Free Analysis →
          </button>
          <p className="mt-5 text-sm text-slate-500">
            No account required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Meterline. Smarter AI spending starts here.
      </footer>
    
    <WorkloadForm/>
    </main>
  );
}