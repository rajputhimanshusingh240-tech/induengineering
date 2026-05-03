import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

export function Projects() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: 'Gujarat Electricity Board',
      location: 'Wanakbori, Gujarat',
      capacity: '800 MW Supercritical Thermal Power',
      scope: 'TG and BOP area Static & Rotating Equipment\'s Erection, Alignments and Commissioning',
      image: 'https://images.unsplash.com/photo-1707498633827-936bb448b513?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx0aGVybWFsJTIwcG93ZXIlMjBzdGF0aW9uJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'NTPC Power Project',
      location: 'Unchahar, Uttar Pradesh',
      capacity: 'FGD Phase-1 & 2',
      scope: 'Project Technological Structure LHS, GHS, Dewatering Building & Wet Ball Mill, Static & Rotating Equipment\'s Erection',
      image: 'https://images.unsplash.com/photo-1602895973391-20e86b04534a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHx0aGVybWFsJTIwcG93ZXIlMjBzdGF0aW9uJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Adani Power Project (APJL)',
      location: 'Godda, Jharkhand',
      capacity: '800x2 MW',
      scope: 'FGD Project GHS, Dewatering Building and Wet Ball Mill, Static & Rotating Equipment\'s Erection, Alignments and Commissioning',
      image: 'https://images.unsplash.com/photo-1678981224119-769f75929da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHx0aGVybWFsJTIwcG93ZXIlMjBzdGF0aW9uJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'NTPC Sipat Thermal Power Project',
      location: 'Chhattisgarh',
      capacity: '500x3 MW',
      scope: 'FGD Project Technological Structure, LHS, GHS, Dewatering Building & Wet Ball Mill, Static & Rotating Equipment\'s Erection',
      image: 'https://images.unsplash.com/photo-1599573697161-193525f68098?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHx0aGVybWFsJTIwcG93ZXIlMjBzdGF0aW9uJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Bharat Aluminium Company Ltd. (BALCO)',
      location: 'Chhattisgarh',
      capacity: 'Industrial Manufacturing',
      scope: 'Bake Oven Structure & all Equipment\'s Assembly, Erection, Alignments and Commissioning',
      image: 'https://images.unsplash.com/photo-1734675427617-b09602763c27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx0aGVybWFsJTIwcG93ZXIlMjBzdGF0aW9uJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NzU1ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Commercial Office Complex',
      location: 'Patna, Bihar',
      capacity: '12-Story Commercial Building',
      scope: 'Complete structural and MEP works, facade installation, interior finishing and project management',
      image: 'https://images.unsplash.com/photo-1704297275778-8763889fa47d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzc3NTU5NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Industrial Warehouse & Logistics Hub',
      location: 'Muzaffarpur, Bihar',
      capacity: '50,000 sq ft Warehouse',
      scope: 'Steel structure fabrication, concrete flooring, storage systems installation and material handling equipment setup',
      image: 'https://images.unsplash.com/photo-1772306814076-ff65f53ac438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzc3NTU5NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Pharmaceutical Manufacturing Plant',
      location: 'Gujarat',
      capacity: 'API Production Facility',
      scope: 'Clean room construction, HVAC systems, equipment installation and regulatory compliance infrastructure',
      image: 'https://images.unsplash.com/photo-1764505879025-54d52167c77f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWN0b3J5JTIwY29uc3RydWN0aW9uJTIwaW5kdXN0cmlhbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NzU1OTcxMHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Steel Processing & Fabrication Unit',
      location: 'Jharkhand',
      capacity: 'Heavy Industrial Unit',
      scope: 'Foundation works, structural steel erection, overhead crane installation and utility systems integration',
      image: 'https://images.unsplash.com/photo-1776173954480-da7fae41059f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxmYWN0b3J5JTIwY29uc3RydWN0aW9uJTIwaW5kdXN0cmlhbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NzU1OTcxMHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Cement Manufacturing Plant',
      location: 'Uttar Pradesh',
      capacity: '2.5 Million TPA',
      scope: 'Kiln installation, grinding unit setup, material handling systems and storage silos construction',
      image: 'https://images.unsplash.com/photo-1771678041556-ab2827125fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxmYWN0b3J5JTIwY29uc3RydWN0aW9uJTIwaW5kdXN0cmlhbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NzU1OTcxMHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Commercial Tower Development',
      location: 'Kolkata, West Bengal',
      capacity: 'Mixed-Use High-Rise',
      scope: 'High-rise construction, curtain wall installation, MEP coordination and smart building systems integration',
      image: 'https://images.unsplash.com/photo-1777138388622-8f0411f9b71f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzc3NTU5NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Food Processing & Cold Storage Facility',
      location: 'Bihar',
      capacity: '10,000 MT Capacity',
      scope: 'Insulated structure construction, refrigeration systems, processing equipment installation and quality control labs',
      image: 'https://images.unsplash.com/photo-1776173954493-6fcf383d3975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8ZmFjdG9yeSUyMGNvbnN0cnVjdGlvbiUyMGluZHVzdHJpYWwlMjBidWlsZGluZ3xlbnwxfHx8fDE3Nzc1NTk3MTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-emerald-500 uppercase tracking-wider mb-4">Our Projects</div>
          <h2 className="text-5xl mb-6 text-slate-900">Engineering Excellence Across Industries</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Successfully delivered 11+ major projects spanning power infrastructure, commercial complexes, industrial manufacturing, and heavy civil construction across India
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.slice(0, 6).map((project, index) => (
            <div
              key={index}
              className="group bg-slate-50 rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-emerald-400 mb-2">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm">{project.capacity}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl mb-3 text-slate-900">{project.title}</h3>
                <div className="flex items-center gap-2 text-slate-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{project.location}</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{project.scope}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {projects.slice(6).map((project, index) => (
            <div
              key={index}
              className="group bg-slate-50 rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row"
            >
              <div className="relative md:w-2/5 h-64 md:h-auto overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6 md:w-3/5 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-emerald-500 mb-3">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-sm uppercase tracking-wider">Completed</span>
                </div>
                <h3 className="text-2xl mb-3 text-slate-900">{project.title}</h3>
                <div className="flex items-center gap-2 text-slate-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{project.location}</span>
                </div>
                <p className="text-slate-600 leading-relaxed">{project.scope}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-3xl mb-4 text-slate-900">Many More Projects Delivered</h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              With a proven track record across power generation, industrial manufacturing, commercial infrastructure, and heavy civil construction, we have successfully completed numerous projects of varying scales and complexities. Each project reflects our commitment to quality, safety, and timely delivery.
            </p>
            <button
              onClick={scrollToContact}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg transition-all shadow-lg shadow-emerald-500/20 inline-flex items-center gap-2"
            >
              Discuss Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
