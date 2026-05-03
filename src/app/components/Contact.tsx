import { Mail, MapPin, Phone } from 'lucide-react';
import { supabase } from '../../../utils/supabase/client';

export function Contact() {

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const payload = {
      first_name: formData.get("firstName"),
      last_name: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      project_type: formData.get("projectType"),
      message: formData.get("message")
    };

    // 1. Save to Supabase
    const { error } = await supabase
      .from('contact_leads')
      .insert([payload]);

    if (error) {
      console.error(error);
      alert("Error submitting form");
      return;
    }

    // 2. Call Email Function
    try {
      await fetch("https://irwineksnqxhjbhhlhq.functions.supabase.co/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.error("Email failed:", err);
    }

    // 3. Success
    alert("Submitted successfully 🚀");
    e.target.reset();
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* LEFT SIDE */}
          <div>
            <div className="text-emerald-500 uppercase tracking-wider mb-4">Get In Touch</div>
            <h2 className="text-5xl mb-6 text-slate-900">Let's Build Your Vision Together</h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Indu Engineering is your trusted partner in construction, committed to turning your vision into reality with precision and excellence.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <MapPin className="text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Visit Us</h4>
                  <p className="text-slate-600">MANIKPUR, PAROO</p>
                  <p className="text-slate-600">MUZAFFARPUR, BIHAR - 843107</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Phone className="text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Call Us</h4>
                  <p className="text-slate-600">+91 9244274535</p>
                  <p className="text-slate-600">+91 9304785143</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Mail className="text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Email Us</h4>
                  <p className="text-slate-600">induengineering22@gmail.com</p>
                  <p className="text-slate-600">induengineering@outlook.com</p>
                </div>
              </div>
            </div>

            <div className="mt-10 bg-slate-50 p-6 rounded-xl border">
              <p className="italic text-slate-700 mb-4">
                "Engineering excellence, powering progress with precision, passion and integrity."
              </p>
              <p className="text-sm text-slate-600">Registration Number</p>
              <p className="font-medium">BR-23-00470Z4</p>
              <p className="text-sm text-slate-600 mt-2">
                GSTIN: 10EQKPS0729A1Z9
              </p>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-slate-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-3xl mb-8 text-slate-900">Send Us a Message</h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <input name="firstName" type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-lg border" />
                <input name="lastName" type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-lg border" />
              </div>

              <input name="email" type="email" placeholder="Email" className="w-full px-4 py-3 rounded-lg border" />
              <input name="phone" type="tel" placeholder="Phone" className="w-full px-4 py-3 rounded-lg border" />

              <select name="projectType" className="w-full px-4 py-3 rounded-lg border">
                <option>Industrial Construction</option>
                <option>Commercial Construction</option>
                <option>Residential Construction</option>
              </select>

              <textarea name="message" placeholder="Message" className="w-full px-4 py-3 rounded-lg border" />

              <button type="submit" className="w-full bg-emerald-500 text-white py-4 rounded-lg">
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}