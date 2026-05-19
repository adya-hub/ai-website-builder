import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/layout/Hero";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      
      {/* Features Section */}
      <section id="features" className="py-24 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything you need</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Our AI-powered platform provides all the tools necessary to create 
              high-performance, beautiful websites in seconds.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "AI Generation",
                description: "Just tell the AI what you want, and it will generate the structure and content.",
                icon: "✨"
              },
              {
                title: "Real-time Preview",
                description: "See your changes instantly as the AI updates your website's design.",
                icon: "👁️"
              },
              {
                title: "One-click Deploy",
                description: "Launch your website to the world with a single click once you're ready.",
                icon: "🚀"
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/[0.07] transition-colors">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
