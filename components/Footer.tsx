import Link from 'next/link';

export function Footer() {
  return (
    <footer id="contact" className="bg-background pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <span className="font-display text-xl tracking-[0.2em] uppercase text-white">Orindle</span>
            </div>
            <p className="text-[#888] font-light max-w-sm text-[12px]">
              Premium websites for service businesses and growing brands.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 text-[11px] uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              {['Services', 'Pricing', 'Process', 'FAQ'].map((link) => (
                <li key={link}>
                  <Link href={`/#${link.toLowerCase()}`} className="text-[#777] hover:text-white transition-colors text-[12px]">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 text-[11px] uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:tejas@orindle.com" className="text-[#777] hover:text-white transition-colors text-[12px] border-b border-[#333] pb-0.5 hover:border-white">
                  tejas@orindle.com
                </a>
              </li>
              <li>
                 <Link href="https://calendar.app.google/gnWB9ykYHK5hXKWH7" target="_blank" className="text-primary hover:text-primary-dark transition-colors text-[12px]">
                   Book a Call
                 </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-[#555] uppercase tracking-wide">
            © 2026 Orindle. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-[#555] uppercase tracking-wide">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
