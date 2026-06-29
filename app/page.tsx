import ParticlesBackground from "@/components/components/ParticlesBackground";

export default function Home() {
  return (
    <main className="relative w-full h-full">
      {/* 背景粒子 */}
      <ParticlesBackground />

      {/* ===== SECTION 1 HERO ===== */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <div className="z-10 px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-wide">
            Baby. Reimagined.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/70">
            Premium design for the next generation.
          </p>
        </div>
      </section>

      {/* ===== SECTION 2 PRODUCT ===== */}
      <section className="relative h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          {/* 左侧文案 */}
          <div>
            <h2 className="text-4xl md:text-5xl font-light">
              Smart Stroller
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              Designed for modern parents.
              Lightweight. Safe. Intelligent movement control.
            </p>
          </div>

          {/* 右侧视觉占位 */}
          <div className="h-[400px] md:h-[500px] rounded-2xl bg-gradient-to-br from-pink-400/30 via-purple-400/20 to-blue-400/20 backdrop-blur-xl border border-white/10" />
        </div>
      </section>

      {/* ===== SECTION 3 BRAND ===== */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <div className="max-w-3xl px-6">
          <h2 className="text-4xl md:text-6xl font-light">
            Designed for Life.
          </h2>

          <p className="mt-8 text-white/60 leading-relaxed">
            We believe baby products should be as beautiful as they are functional.
            Every detail matters. Every moment matters.
          </p>

          <button className="mt-10 px-8 py-3 rounded-full bg-white text-black hover:bg-white/90 transition">
            Explore Products
          </button>
        </div>
      </section>
    </main>
  );
}