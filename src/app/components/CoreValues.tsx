import { Award, Lightbulb, Leaf, Shield, Users } from 'lucide-react';

export function CoreValues() {
  const values = [
    {
      icon: Award,
      title: 'Quality',
      description: 'We prioritize excellence in every project, ensuring top-tier craftsmanship and attention to detail.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace new technologies and methodologies to deliver cutting-edge construction solutions.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We are committed to environmentally friendly practices and sustainable building techniques.'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Our business practices are rooted in transparency, honesty, and ethical conduct.'
    },
    {
      icon: Users,
      title: 'Customer Satisfaction',
      description: 'We strive to understand and exceed our clients\' needs and expectations.'
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="text-emerald-400 uppercase tracking-wider mb-4">Our Core Values</div>
          <h2 className="text-5xl mb-6">Built on a Foundation of Excellence</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            The principles that guide every project and partnership we undertake
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500 group-hover:border-emerald-500 transition-all duration-300">
                <value.icon className="w-10 h-10 text-emerald-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl mb-3">{value.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* TEAM SECTION */}
        <div className="mt-20 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-12 border border-slate-700">
          <div className="text-center mb-12">
            <h3 className="text-3xl mb-6">Our Team</h3>
            <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Indu Engineering boasts a diverse team of experienced engineers, architects, project managers, and skilled labourers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

            {/* Managing Director */}
            <div className="bg-slate-900/50 rounded-xl overflow-hidden border border-slate-600 hover:border-emerald-500 transition-all">
              <div className="h-64 overflow-hidden">
                <img
                  src="/md.jpeg"
                  alt="Digvijay Narayan Singh"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="text-2xl mb-2">Digvijay Narayan Singh</h4>
                <p className="text-emerald-400 text-lg">Managing Director</p>
              </div>
            </div>

            {/* Head of Operations */}
            <div className="bg-slate-900/50 rounded-xl overflow-hidden border border-slate-600 hover:border-emerald-500 transition-all">
              <div className="h-64 overflow-hidden">
                <img
                  src="/hop.jpeg"
                  alt="Himanshu Singh"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="text-2xl mb-2">Himanshu Singh</h4>
                <p className="text-emerald-400 text-lg">Head of Operations</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}