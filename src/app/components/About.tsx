import { ImageWithFallback } from './figma/ImageWithFallback';
import { Target, Eye, Award } from 'lucide-react';

export function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-emerald-500 uppercase tracking-wider mb-4">About Indu Engineering</div>
            <h2 className="text-5xl mb-6 text-slate-900">Excellence in Industrial Construction</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Indu Engineering is a premier construction company specializing in delivering high-quality engineering solutions for power plants, refineries, and industrial facilities. With a robust portfolio spanning residential, commercial, and industrial sectors, we pride ourselves on our commitment to excellence, innovation, and sustainability.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Based in Muzaffarpur, Bihar, our experienced team of engineers, architects, and project managers deliver superior results through collaboration, innovation, and meticulous planning.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-slate-900">Our Mission</h3>
                  <p className="text-slate-600">To build high-quality, innovative, and sustainable structures that exceed client expectations.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-slate-900">Our Vision</h3>
                  <p className="text-slate-600">To be a leader in the construction industry, recognized for exceptional craftsmanship.</p>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-3 bg-slate-100 px-6 py-4 rounded-lg">
              <Award className="w-8 h-8 text-emerald-600" />
              <div>
                <div className="text-sm text-slate-600">Registered Company</div>
                <div className="text-slate-900">Reg. No. BR-23-00470Z4</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1755239594249-9f9e2afc82f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVybWFsJTIwcG93ZXIlMjBzdGF0aW9uJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Power Plant Equipment"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1772376920794-326f1bc87be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwb3dlciUyMHBsYW50JTIwaW5kdXN0cmlhbCUyMGVuZ2luZWVyaW5nfGVufDF8fHx8MTc3NzU1ODg3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Industrial Cooling Towers"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1722230428078-591f520674b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwY29uc3RydWN0aW9uJTIwd29ya2VyfGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Construction Worker"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1687688970606-98d52ef3dc41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxwb3dlciUyMHBsYW50JTIwaW5kdXN0cmlhbCUyMGVuZ2luZWVyaW5nfGVufDF8fHx8MTc3NzU1ODg3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Industrial Pipes"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
