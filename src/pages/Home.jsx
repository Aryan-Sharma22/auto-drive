import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { CARS_DATA } from '../data/carsData';

// Gallery images are kept in an array and displayed with .map()
const GALLERY_SLIDES = [
  { image: '/images/porsche911.png', alt: 'Porsche 911 Details', title: 'Porsche 911 Heritage', caption: 'Timeless rear-engine silhouette refined over six decades.' },
  { image: '/images/teslas.webp', alt: 'Tesla Model S Aerodynamics', title: 'Tesla Tri-Motor Tech', caption: 'Sub-2-second hypercar acceleration in an executive package.' },
  { image: '/images/lamborghini.jpg', alt: 'Lamborghini Huracan Italian Craft', title: "Sant'Agata Masterpiece", caption: 'Unadulterated Italian drama and sharp aerodynamic edges.' },
  { image: '/images/mercedes.jpg', alt: 'Mercedes AMG Presence', title: 'Affalterbach Precision', caption: 'Aggressive front splitter and track-dominant rear wing.' },
];

export default function Home() {
  const location = useLocation();
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    interest: 'test-drive',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'AutoDrive | Luxury Performance Showroom';
    document.body.classList.add('home-page');
    return () => {
      document.body.classList.remove('home-page');
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setContactForm({
      name: '',
      email: '',
      interest: 'test-drive',
      message: '',
    });
  };

  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-media">
            <img
              src="/images/real.png"
              alt="Luxury Porsche sports car on a mountain road"
              fetchPriority="high"
            />
          </div>
          <div className="hero-overlay"></div>
          <div className="container hero-container">
            <div className="hero-content">
              <span className="hero-kicker">
                WELCOME TO <span>AUTODRIVE</span>
              </span>
              <h1 className="hero-title">
                Experience.
                <br />
                Explore.
                <br />
                <span className="title-accent">Drive.</span>
              </h1>
              <div className="hero-line"></div>
              <p className="hero-desc">
                Discover elite performance.
                <br />
                Where luxury meets horsepower.
              </p>
              <div className="hero-actions">
                <Link to="/cars" className="btn btn-primary hero-btn">
                  Explore Collection
                  <span>→</span>
                </Link>
                <Link to="/test-drive" className="btn btn-glass hero-btn">
                  Book a Test Drive
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* BRAND STRIP */}
        <section className="brand-strip" aria-label="Showroom Brands">
          <div className="container">
            <div className="brand-grid">
              <div className="brand-item">PORSCHE</div>
              <div className="brand-item">TESLA</div>
              <div className="brand-item">LAMBORGHINI</div>
              <div className="brand-item">MERCEDES-AMG</div>
              <div className="brand-item">BMW M</div>
              <div className="brand-item">AUDI SPORT</div>
            </div>
          </div>
        </section>

        {/* ABOUT AUTODRIVE */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">About AutoDrive</span>
              <h2 className="section-title">More than a showroom.</h2>
              <p className="section-desc centered">
                AutoDrive bridges the gap between automotive aspiration and reality. We empower enthusiasts and collectors to explore exhaustive technical specifications, arrange tailored rentals, schedule private test drives, and initiate verified vehicle purchases.
              </p>
            </div>

            <div className="grid-3">
              <article className="card">
                <span className="card-number">01</span>
                <h3 className="card-title">Curated Collection</h3>
                <p className="card-text">
                  Every sports car and grand tourer in our catalog undergoes rigorous multi-point mechanical and aesthetic certification before joining our showroom.
                </p>
              </article>

              <article className="card">
                <span className="card-number">02</span>
                <h3 className="card-title">Transparent Information</h3>
                <p className="card-text">
                  No obscure metrics or sales ambiguity. We provide comprehensive performance figures, powertrain details, track dynamics, and pricing frameworks.
                </p>
              </article>

              <article className="card">
                <span className="card-number">03</span>
                <h3 className="card-title">Personalised Experience</h3>
                <p className="card-text">
                  Whether booking an exclusive weekend getaway rental or acquiring a permanent performance machine, our automotive specialists cater to your exacting preferences.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* STATISTICS SECTION */}
        <section className="section-sm section-dark-band" aria-label="Key Statistics">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number">50+</span>
                <span className="stat-label">Premium Vehicles</span>
                <p className="stat-subtext">Certified exotic &amp; sports models</p>
              </div>
              <div className="stat-card">
                <span className="stat-number">6</span>
                <span className="stat-label">Luxury Brands</span>
                <p className="stat-subtext">Industry-defining manufacturers</p>
              </div>
              <div className="stat-card">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Digital Access</span>
                <p className="stat-subtext">Instant booking &amp; spec comparisons</p>
              </div>
              <div className="stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">Customer Focus</span>
                <p className="stat-subtext">Dedicated concierge assistance</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED CARS COLLECTION */}
        <section className="section" id="featured-cars">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">Showroom Highlights</span>
              <h2 className="section-title">Featured Fleet</h2>
              <p className="section-desc centered">
                Explore our world-class line-up. Every vehicle is available for detailed inspection, short-term luxury rental, or ownership consultation.
              </p>
            </div>

            <div className="grid-3">
              {CARS_DATA.slice(0, 6).map((car) => (
                <CarCard key={car.id} car={car} variant="home" />
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/cars" className="btn btn-primary">
                View Complete Inventory ({CARS_DATA.length} Models) &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* HEAD-TO-HEAD COMPARISON */}
        <section className="section section-dark-band" id="compare">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">Engineering Benchmark</span>
              <h2 className="section-title">Head-to-Head Comparison</h2>
              <p className="section-desc centered">
                Analyze direct metrics across distinct powertrain philosophies: rear-engine flat-six, tri-motor electric torque, and atmospheric V10 crescendo.
              </p>
            </div>

            <div className="table-responsive">
              <table className="compare-table" aria-label="Car Comparison Matrix">
                <thead>
                  <tr>
                    <th>Specification</th>
                    <th>Porsche 911 Carrera</th>
                    <th className="highlight-col">Tesla Model S Plaid</th>
                    <th>Lamborghini Huracán</th>
                    <th>Mercedes-AMG GT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Powertrain Type</strong>
                    </td>
                    <td>3.0L Twin-Turbo Flat-6</td>
                    <td>Tri-Motor All-Electric</td>
                    <td>5.2L Naturally Aspirated V10</td>
                    <td>4.0L V8 Biturbo</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Horsepower</strong>
                    </td>
                    <td>379 HP</td>
                    <td>
                      <strong>1,020 HP</strong>
                    </td>
                    <td>631 HP</td>
                    <td>720 HP</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>0–60 mph Acceleration</strong>
                    </td>
                    <td>4.0 seconds</td>
                    <td>
                      <strong>1.99 seconds</strong>
                    </td>
                    <td>2.8 seconds</td>
                    <td>3.1 seconds</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Top Speed</strong>
                    </td>
                    <td>182 mph</td>
                    <td>200 mph</td>
                    <td>
                      <strong>202 mph</strong>
                    </td>
                    <td>
                      <strong>202 mph</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Drivetrain</strong>
                    </td>
                    <td>Rear-Wheel Drive</td>
                    <td>All-Wheel Drive</td>
                    <td>All-Wheel Drive</td>
                    <td>Rear-Wheel Drive</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Starting Price</strong>
                    </td>
                    <td>$122,000</td>
                    <td>$89,990</td>
                    <td>$249,865</td>
                    <td>$325,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DESIGN & PRESENCE GALLERY */}
        <section className="section" id="gallery">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">Showroom Atmosphere</span>
              <h2 className="section-title">Design &amp; Presence</h2>
              <p className="section-desc centered">
                A glimpse inside our studio collection. Built with pure CSS scroll-snapping for fluid mobile swipe and desktop drag navigation.
              </p>
            </div>

            <div className="gallery-slider-wrap">
              <div className="gallery-slider">
                {GALLERY_SLIDES.map((slide) => (
                  <div className="gallery-slide" key={slide.image}>
                    <div className="gallery-slide-img">
                      <img src={slide.image} alt={slide.alt} loading="lazy" />
                    </div>
                    <div className="gallery-slide-caption">
                      <h4>{slide.title}</h4>
                      <p>{slide.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHY AUTODRIVE */}
        <section className="section section-dark-band" id="why-us">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">The AutoDrive Advantage</span>
              <h2 className="section-title">Why AutoDrive</h2>
              <p className="section-desc centered">
                We have reimagined the luxury automotive discovery process from the ground up.
              </p>
            </div>

            <div className="grid-4">
              <div className="card">
                <span className="card-number">01</span>
                <h3 className="card-title">Curated Collection</h3>
                <p className="card-text">
                  Carefully selected performance and luxury vehicles meeting our uncompromising criteria.
                </p>
              </div>

              <div className="card">
                <span className="card-number">02</span>
                <h3 className="card-title">Private Test Drives</h3>
                <p className="card-text">
                  Experience your preferred vehicle on curated routes before making a final decision.
                </p>
              </div>

              <div className="card">
                <span className="card-number">03</span>
                <h3 className="card-title">Flexible Options</h3>
                <p className="card-text">
                  Rent for special occasions, purchase outright, or explore bespoke finance terms.
                </p>
              </div>

              <div className="card">
                <span className="card-number">04</span>
                <h3 className="card-title">Premium Support</h3>
                <p className="card-text">
                  Clear, honest information and dedicated automotive consultants throughout your journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLIENT PERSPECTIVES */}
        <section className="section" id="reviews">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">Client Perspectives</span>
              <h2 className="section-title">Showroom Feedback</h2>
              <p className="section-desc centered">
                Verified student project demonstration testimonials showcasing client satisfaction.
              </p>
            </div>

            <div className="grid-3">
              <div className="testimonial-card">
                <div>
                  <div className="testimonial-rating">★★★★★</div>
                  <p className="testimonial-quote">
                    &quot;AutoDrive makes comparing premium cars incredibly simple. The technical depth and side-by-side data make high-end car shopping effortless.&quot;
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">RS</div>
                  <div>
                    <h4 className="testimonial-name">Rahul Sharma</h4>
                    <span className="testimonial-role">Porsche 911 Enthusiast</span>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div>
                  <div className="testimonial-rating">★★★★★</div>
                  <p className="testimonial-quote">
                    &quot;Beautiful presentation and all the important specifications are easy to find. The rental process for the weekend was completely hassle-free.&quot;
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">PP</div>
                  <div>
                    <h4 className="testimonial-name">Priya Patel</h4>
                    <span className="testimonial-role">Executive Member</span>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div>
                  <div className="testimonial-rating">★★★★★</div>
                  <p className="testimonial-quote">
                    &quot;The test-drive experience section makes the website feel like a real showroom. Scheduling my track-day briefing was smooth and transparent.&quot;
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">AK</div>
                  <div>
                    <h4 className="testimonial-name">Aman Kapoor</h4>
                    <span className="testimonial-role">Automotive Collector</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-dark-band" id="faq">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">Common Inquiries</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-desc centered">
                Find answers to common questions regarding vehicle reservations, test drives, and showroom policies.
              </p>
            </div>

            <div className="faq-list">
              <details className="faq-item" name="faq-group">
                <summary>
                  <span>Can I book a private test drive?</span>
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">
                  Yes. Private test drives can be scheduled through our{' '}
                  <Link to="/test-drive" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    Test Drive booking page
                  </Link>
                  . An automotive specialist will confirm your selected vehicle, preferred date, and route orientation.
                </div>
              </details>

              <details className="faq-item" name="faq-group">
                <summary>
                  <span>Can I rent a car for a weekend or corporate event?</span>
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">
                  Absolutely. We provide flexible daily and weekend rental packages with fully comprehensive insurance and complimentary doorstep delivery. Visit our{' '}
                  <Link to="/rent" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    Rental Section
                  </Link>{' '}
                  for rates.
                </div>
              </details>

              <details className="faq-item" name="faq-group">
                <summary>
                  <span>Can I request purchase and financing information?</span>
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">
                  Yes. You can explore available inventory, estimate monthly lease or finance structures, and submit purchase requests directly on our{' '}
                  <Link to="/purchase" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    Purchase page
                  </Link>
                  .
                </div>
              </details>

              <details className="faq-item" name="faq-group">
                <summary>
                  <span>Are all vehicles available for immediate delivery?</span>
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">
                  All showroom inventory labeled &quot;Verified In Showroom&quot; is ready for immediate handover or shipment. Custom allocation builds are subject to manufacturer lead times.
                </div>
              </details>

              <details className="faq-item" name="faq-group">
                <summary>
                  <span>Do I need an account to browse the vehicles?</span>
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">
                  No account is required to explore specs, compare models, or browse our fleet. Creating a free account enables saved preferences and faster enquiry submissions.
                </div>
              </details>

              <details className="faq-item" name="faq-group">
                <summary>
                  <span>Is online payment processed through this website?</span>
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">
                  This website serves as a frontend educational demonstration and showroom discovery portal. No real financial transactions or live card charges occur online; inquiries are handled privately at our studio.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-card-info">
                <span className="section-kicker">Visit Our Studio</span>
                <h2 className="section-title">Get in Touch</h2>
                <p className="card-text">
                  Our showroom consultants are available daily to answer technical questions, arrange private consultations, and prepare vehicles for viewing.
                </p>

                <div className="contact-detail-box">
                  <div className="contact-item">
                    <div className="contact-icon-pill">📍</div>
                    <div className="contact-item-text">
                      <strong>Studio Address</strong>
                      <p>AutoDrive Studio, Chandigarh Road, Rajpura, Punjab 140401</p>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon-pill">📞</div>
                    <div className="contact-item-text">
                      <strong>Phone Consultation</strong>
                      <p>
                        <a href="tel:+919876543210">+91 98765 43210</a>
                      </p>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon-pill">✉️</div>
                    <div className="contact-item-text">
                      <strong>Direct Email</strong>
                      <p>
                        <a href="mailto:concierge@autodrive.com">concierge@autodrive.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon-pill">⏱️</div>
                    <div className="contact-item-text">
                      <strong>Showroom Hours</strong>
                      <p>Monday – Sunday: 10:00 AM – 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-card">
                <div className="demo-badge-banner">
                  <span>ℹ️</span>
                  <div>
                    <strong>Showroom Demo:</strong> Submitting this form sends an enquiry to our demonstration team.
                  </div>
                </div>

                {contactSubmitted && (
                  <div className="demo-badge-banner" role="status" style={{ borderColor: 'rgba(16, 185, 129, 0.35)' }}>
                    <span>✓</span>
                    <div>
                      <strong>Message Received:</strong> Thank you! Our Rajpura showroom concierge will follow up shortly.
                    </div>
                  </div>
                )}

                <form onSubmit={handleContactSubmit}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-name">Full Name *</label>
                      <input
                        type="text"
                        id="contact-name"
                        className="form-control"
                        name="name"
                        placeholder="e.g. Aryan Sharma"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email">Email Address *</label>
                      <input
                        type="email"
                        id="contact-email"
                        className="form-control"
                        name="email"
                        placeholder="e.g. aryan@example.com"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-interest">Area of Interest</label>
                    <select
                      id="contact-interest"
                      className="form-control"
                      name="interest"
                      value={contactForm.interest}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, interest: e.target.value }))
                      }
                    >
                      <option value="test-drive">Private Test Drive</option>
                      <option value="rental">Luxury Rental</option>
                      <option value="purchase">Vehicle Purchase</option>
                      <option value="general">General Inquiries</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Your Message *</label>
                    <textarea
                      id="contact-message"
                      className="form-control"
                      name="message"
                      placeholder="Specify vehicle model or requirements..."
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Send Showroom Message &rarr;
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        variant="full"
        studioEmail="rajpura@autodrive.com"
        brandDescription="A premier digital showroom delivering precision automotive insights, luxury car rentals, and private acquisition support."
        bottomText="© 2026 AutoDrive Luxury Automotive. Academic paired frontend project crafted with React & CSS3."
        topLinkTo="#home"
        topLinkLabel="Back to Top ↑"
        showPrivacyLink={true}
      />
    </>
  );
}
