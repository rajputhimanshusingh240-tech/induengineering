export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-3">
            
            {/* ✅ LOGO FIXED */}
            <img
              src="/logo.jpeg"
              alt="Indu Engineering Logo"
              className="w-12 h-12 object-contain bg-white rounded-lg p-1"
            />

            <div>
              <div className="text-xl">INDU ENGINEERING</div>
              <div className="text-xs text-slate-400">
                Engineering Excellence Since Inception
              </div>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Indu Engineering. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs mt-1">
              Muzaffarpur, Bihar | Reg. No. BR-23-00470Z4
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}