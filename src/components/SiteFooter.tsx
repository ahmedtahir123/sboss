export function SiteFooter() {
  return (
    <footer className="bg-[hsl(152,55%,10%)] text-primary-foreground mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-base font-bold gold-text mb-3">CLICK — Competitive and Livable City of Karachi</h3>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Investment Department, Government of Sindh. Your one-stop source for investment
            opportunities in Sindh, Pakistan. The platform connects you with the latest information
            on the business environment, policies, and incentives available in the region.
          </p>
        </div>
        <div>
          <h3 className="text-base font-bold gold-text mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>
              <a
                href="https://ioc-ey.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-foreground transition-colors"
              >
                IOC
              </a>
            </li>
            <li>
              <a
                href="https://sindh-asset-connect.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-foreground transition-colors"
              >
                WMI
              </a>
            </li>
            <li>
              <a
                href="https://sindhinvestment.gos.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-foreground transition-colors"
              >
                Sindh Investment Department
              </a>
            </li>
            <li>
              <a
                href="https://business.gos.pk/en/introduction"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-foreground transition-colors"
              >
                SBOSS Login
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-bold gold-text mb-3">Contact</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>1st Floor, Block-A, FTC Building</li>
            <li>Shahrah-e-Faisal, Karachi</li>
            <li>+92-2199207557</li>
            <li>+92-2199207558</li>
            <li>
              <a href="mailto:info@business.gos.pk" className="hover:text-primary-foreground transition-colors">
                info@business.gos.pk
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-primary-foreground/60">
          <span>© 2026 Government of Sindh. All rights reserved.</span>
          <span>An Official Government of Sindh Website · Confidential &amp; Proprietary</span>
        </div>
      </div>
    </footer>
  );
}
