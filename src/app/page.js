import { Hexagon, Truck, Leaf, HeartHandshake, Check, Droplet, MessageCircle } from "lucide-react";

export default function Home() {
  const whatsappNumber = "254142029498";
  const whatsappLinkGeneral = `https://wa.me/${whatsappNumber}?text=Hello%20Richard%20Honey,%20I%20would%20like%20to%20place%20an%20order.`;
  const whatsappLinkHalfKg = `https://wa.me/${whatsappNumber}?text=Hello%20Richard%20Honey,%20I%20would%20like%20to%20order%20the%201/2%20Kg%20(500g)%20package%20for%20500%20KSH.`;
  const whatsappLinkFullKg = `https://wa.me/${whatsappNumber}?text=Hello%20Richard%20Honey,%20I%20would%20like%20to%20order%20the%20Full%201%20Kg%20package%20for%20990%20KSH.`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navigation */}
      <nav className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', position: 'absolute', top: 0, width: '100%', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="glass-panel" style={{ width: '48px', height: '48px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%' }}>
            <Hexagon className="text-gradient" size={24} color="var(--honey-primary)" />
          </div>
          <h1 className="font-playfair text-gradient" style={{ fontSize: '20px', fontWeight: 'bold' }}>Richard Honey</h1>
        </div>
        <div className="nav-links">
          <a href="#pricing" style={{ fontWeight: 500 }}>Pricing</a>
          <a href="#features" style={{ fontWeight: 500 }}>Features</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main style={{ flex: 1 }}>
        <section className="section" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100vw',
            height: '100vw',
            maxWidth: '800px',
            maxHeight: '800px',
            background: 'radial-gradient(circle, var(--honey-glow) 0%, transparent 60%)',
            borderRadius: '50%',
            zIndex: 0
          }} />
          
          <div className="container" style={{ zIndex: 1, textAlign: 'center', maxWidth: '800px', margin: '0 auto', marginTop: '40px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'var(--honey-glow)', borderRadius: '20px', marginBottom: '24px', fontWeight: 'bold', color: 'var(--honey-primary)', fontSize: '0.9rem' }}>
              <Truck size={16} /> Free Delivery in Nairobi
            </div>
            <h2 className="font-playfair text-hero">
              Pure, Natural <span className="text-gradient">Honey</span> Delivered to You.
            </h2>
            <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '40px', lineHeight: 1.6, marginLeft: 'auto', marginRight: 'auto', maxWidth: '600px' }}>
              Experience the rich, golden taste of 100% organic honey sourced from local farms. Perfect for your tea, recipes, or daily health routine.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a href={whatsappLinkGeneral} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', maxWidth: '280px', display: 'flex', gap: '10px' }}>
                <MessageCircle size={20} /> Order via WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="section" style={{ position: 'relative', background: 'rgba(0,0,0,0.01)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <h2 className="font-playfair text-gradient" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Simple Pricing</h2>
              <p style={{ fontSize: '1.1rem', opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>Choose your preferred size. Free delivery within Nairobi included.</p>
            </div>

            <div className="pricing-grid">
              {/* 1/2 Kg Card */}
              <div className="glass-panel" style={{ padding: '40px 30px', textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}><Droplet size={48} color="var(--honey-primary)" /></div>
                <h3 className="font-playfair" style={{ fontSize: '1.8rem', marginBottom: '10px' }}>Half Kilo</h3>
                <p style={{ opacity: 0.7, marginBottom: '30px', fontSize: '0.9rem' }}>Perfect for individual use and trying out our pure honey.</p>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '30px' }}>500 <span style={{ fontSize: '1rem', opacity: 0.6 }}>KSH</span></div>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px', textAlign: 'left', fontSize: '0.95rem' }}>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={18} color="var(--honey-primary)" /> 500g Pure Honey</li>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={18} color="var(--honey-primary)" /> Glass Jar Packaging</li>
                  <li style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--honey-primary)', fontWeight: 'bold' }}><Check size={18} /> Free Nairobi Delivery</li>
                </ul>
                <a href={whatsappLinkHalfKg} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', marginTop: 'auto', display: 'flex', gap: '10px' }}>
                  <MessageCircle size={20} /> Order 1/2 Kg
                </a>
              </div>

              {/* 1 Kg Card */}
              <div className="glass-panel" style={{ padding: '40px 30px', textAlign: 'center', display: 'flex', flexDirection: 'column', borderColor: 'var(--honey-primary)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, var(--honey-primary), var(--honey-secondary))', color: '#fff', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>Best Value</div>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}><Droplet size={56} color="var(--honey-primary)" /></div>
                <h3 className="font-playfair" style={{ fontSize: '2rem', marginBottom: '10px' }}>Full Kilo</h3>
                <p style={{ opacity: 0.7, marginBottom: '30px', fontSize: '0.9rem' }}>Ideal for families and regular honey consumers.</p>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '30px', color: 'var(--honey-primary)' }}>990 <span style={{ fontSize: '1rem', opacity: 0.6, color: 'var(--foreground)' }}>KSH</span></div>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px', textAlign: 'left', fontSize: '0.95rem' }}>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={18} color="var(--honey-primary)" /> 1kg Pure Honey</li>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}><Check size={18} color="var(--honey-primary)" /> Premium Glass Jar</li>
                  <li style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--honey-primary)', fontWeight: 'bold' }}><Check size={18} /> Free Nairobi Delivery</li>
                </ul>
                <a href={whatsappLinkFullKg} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', marginTop: 'auto', display: 'flex', gap: '10px' }}>
                  <MessageCircle size={20} /> Order 1 Kg
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="section" style={{ background: 'rgba(0,0,0,0.02)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 className="font-playfair text-gradient" style={{ fontSize: '2.5rem' }}>Why Richard Honey?</h2>
            </div>
            <div className="features-grid" style={{ maxWidth: '1000px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                  <Leaf size={48} color="var(--honey-primary)" />
                </div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>100% Pure & Organic</h4>
                <p style={{ opacity: 0.7, fontSize: '1rem', lineHeight: 1.5 }}>Harvested straight from the comb with zero additives or preservatives.</p>
              </div>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                  <Truck size={48} color="var(--honey-primary)" />
                </div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Free Nairobi Delivery</h4>
                <p style={{ opacity: 0.7, fontSize: '1rem', lineHeight: 1.5 }}>We deliver to your doorstep anywhere in Nairobi at no extra cost.</p>
              </div>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                  <HeartHandshake size={48} color="var(--honey-primary)" />
                </div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Support Local</h4>
                <p style={{ opacity: 0.7, fontSize: '1rem', lineHeight: 1.5 }}>By buying from us, you support local Kenyan beekeepers and communities.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
          <Hexagon size={24} color="var(--honey-primary)" />
          <h2 className="font-playfair text-gradient" style={{ fontSize: '1.5rem' }}>Richard Honey</h2>
        </div>
        <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} Richard Honey. All rights reserved.</p>
      </footer>
    </div>
  );
}
