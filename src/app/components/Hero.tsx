import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-visible pt-20">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1738918929491-3c102ce11c8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8cG93ZXIlMjBwbGFudCUyMGluZHVzdHJpYWwlMjBlbmdpbmVlcmluZ3xlbnwxfHx8fDE3Nzc1NTg4NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Industrial Engineering"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
        <div className="flex items-center gap-3 mb-6">
          
          {/* ✅ LOGO FIXED HERE */}
          <img
            src="/logo.jpeg"
            alt="Indu Engineering Logo"
            className="w-16 h-16 object-contain bg-white rounded-lg p-2"
          />

          <h1 className="text-3xl tracking-wide">INDU ENGINEERING</h1>
        </div>

        <p className="text-emerald-400 text-lg mb-8 max-w-3xl italic">
          Engineering excellence, powering progress with precision, passion and integrity.
        </p>

        <h2 className="text-6xl lg:text-7xl mb-6 max-w-4xl leading-tight">
          Building The Future of <span className="text-emerald-400">Engineering Excellence</span>
        </h2>

        <p className="text-xl text-slate-300 max-w-2xl mb-12 leading-relaxed">
          Comprehensive construction and engineering solutions across power plants, commercial infrastructure, industrial facilities, and heavy civil projects throughout India.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
          >
            Explore Our Projects
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-lg transition-all backdrop-blur-sm"
          >
            Contact Us
          </button>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl">
          <div className="border-l-4 border-emerald-400 pl-4">
            <div className="text-4xl mb-2">800MW+</div>
            <div className="text-slate-400">Power Capacity</div>
          </div>
          <div className="border-l-4 border-emerald-400 pl-4">
            <div className="text-4xl mb-2">11+</div>
            <div className="text-slate-400">Major Projects</div>
          </div>
          <div className="border-l-4 border-emerald-400 pl-4">
            <div className="text-4xl mb-2">100%</div>
            <div className="text-slate-400">Commitment</div>
          </div>
        </div>
      </div>
    </section>
  );
}