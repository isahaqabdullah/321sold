import { Link } from "react-router";
import { categoryPath } from "../../router";
import { currentUser } from "../../data/listings";

export function Footer() {
  const canAccessAdmin = currentUser.role === "admin";
  const FooterLink = ({ label, to }: { label: string; to: string }) => (
    <Link to={to} className="block text-left text-muted-foreground hover:text-foreground" style={{ fontSize: "0.875rem" }}>
      {label}
    </Link>
  );

  return (
    <footer className="mt-24 border-t border-border bg-background">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-4 md:px-10">
        <div>
          <div className="tracking-tight" style={{ fontSize: "1.05rem", fontWeight: 600, letterSpacing: "-0.02em" }}>
            321<span className="text-muted-foreground">Sold</span>
          </div>
          <p className="mt-3 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
            A refined marketplace for enthusiasts, collectors, and drivers.
          </p>
        </div>
        <div className="space-y-2">
          <div style={{ fontSize: "0.875rem" }}>Browse</div>
          <FooterLink label="Cars" to={categoryPath("cars")} />
          <FooterLink label="Parts" to={categoryPath("parts")} />
          <FooterLink label="Watches" to={categoryPath("watches")} />
          <FooterLink label="Cool Stuff" to={categoryPath("cool-stuff")} />
        </div>
        <div className="space-y-2">
          <div style={{ fontSize: "0.875rem" }}>Sell</div>
          <FooterLink label="List an item" to="/sell" />
          <FooterLink label="Seller dashboard" to="/dashboard" />
          {canAccessAdmin ? <FooterLink label="Admin moderation" to="/admin" /> : null}
        </div>
        <div className="space-y-2">
          <div style={{ fontSize: "0.875rem" }}>Company</div>
          <FooterLink label="About & Trust" to="/about" />
          <FooterLink label="Contact" to="/contact" />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 py-5 text-muted-foreground sm:px-5 md:flex-row md:items-center md:justify-between md:px-10" style={{ fontSize: "0.8125rem" }}>
          <span>© {new Date().getFullYear()} 321Sold</span>
          <span>Curated for the people who care.</span>
        </div>
      </div>
    </footer>
  );
}
