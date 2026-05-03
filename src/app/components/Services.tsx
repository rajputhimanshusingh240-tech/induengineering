import { Building2, Factory, Home, Wrench } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Factory,
      title: 'Industrial Construction',
      description: 'Specialized services for power plants, refineries, factories, and warehouses, focusing on efficiency and durability. Expertise in static & rotating equipment erection, alignments, and commissioning.',
      features: ['FGD Projects', 'Equipment Erection', 'Commissioning Services', 'Technological Structures']
    },
    {
      icon: Building2,
      title: 'Commercial Construction',
      description: 'Mechanical construction of office buildings and commercial properties, ensuring functionality and aesthetic appeal with modern standards.',
      features: ['Office Buildings', 'Commercial Properties', 'Project Management', 'Design & Build']
    },
    {
      icon: Home,
      title: 'Residential Construction',
      description: 'Comprehensive services for single-family homes to large residential complexes, including design, construction, and project management.',
      features: ['Single-Family Homes', 'Residential Complexes', 'Custom Design', 'Turnkey Solutions']
    },
    {
      icon: Wrench,
      title: 'Renovation & Remodeling',
      description: 'Professional renovation and remodeling services to update and enhance existing structures, ensuring they meet modern standards and client needs.',
      features: ['Structure Updates', 'Modern Standards', 'Enhancement Services', 'Quality Upgrades']
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-emerald-500 uppercase tracking-wider mb-4">Our Services</div>
          <h2 className="text-5xl mb-6 text-slate-900">Comprehensive Engineering Solutions</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From power plant construction to residential projects, we deliver excellence across all sectors
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-emerald-200"
            >
              <div className="w-16 h-16 rounded-lg bg-emerald-500 flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl mb-4 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
