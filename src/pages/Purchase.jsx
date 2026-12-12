import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CARS_DATA } from '../data/carsData';

export default function Purchase() {
  const [filters, setFilters] = useState({
    brand: 'all',
    condition: 'all',
    price: 'all',
    body: 'all',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  const [purchaseForm, setPurchaseForm] = useState({
    name: '',
    email: '',
    phone: '',
    car: 'porsche-911',
    structure: 'finance',
    timeframe: 'immediate',
    tradein: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'AutoDrive | Purchase & Finance';
  }, []);

  const showcaseCars = useMemo(() => {
    const base = CARS_DATA;

    return base.filter((car) => {
      if (
        appliedFilters.brand !== 'all' &&
        car.brand.toLowerCase() !== appliedFilters.brand
      ) {
        return false;
      }
      if (
        appliedFilters.condition !== 'all' &&
        car.purchaseCondition !== appliedFilters.condition
      ) {
        return false;
      }
      if (appliedFilters.price === 'under150k' && car.priceValue >= 150000) {
        return false;
      }
      if (
        appliedFilters.price === '150k-250k' &&
        (car.priceValue < 150000 || car.priceValue > 250000)
      ) {
        return false;
      }
      if (appliedFilters.price === 'above250k' && car.priceValue <= 250000) {
        return false;
      }
      if (
        appliedFilters.body !== 'all' &&
        car.purchaseBody !== appliedFilters.body
      ) {
        return false;
      }
      return true;
    });
  }, [appliedFilters]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setAppliedFilters({ ...filters });
  };

  const handleInquireClick = (e, carId) => {
    e.preventDefault();
    setPurchaseForm((prev) => ({ ...prev, car: carId }));
    const target = document.getElementById('purchase-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePurchaseSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main style={{ paddingTop: '76px' }}>
        {/* Purchase Hero Banner */}
        <section className="section-sm section-dark-band">
          <div className="container">
            <div className="section-header centered" style={{ marginBottom: 0 }}>
              <span className="section-kicker">Acquisition &amp; Ownership</span>
              <h1 className="section-title">Find your next performance machine.</h1>
              <p className="section-desc centered">
                Browse certified brand-new allocations and verified pre-owned exotic sports cars. Transparent valuation, flexible financing models, and bespoke acquisition advisory.
              </p>
            </div>
          </div>
        </section>

        {/* Search & Filter Visual Area */}
        <section className="section" style={{ paddingBottom: '2rem' }}>
          <div className="container">
            <div className="form-card" style={{ padding: '1.5rem 2rem' }}>
              <form
                onSubmit={handleFilterSubmit}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr)) auto',
                  gap: '1rem',
                  alignItems: 'end',
                }}
              >
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="search-brand" style={{ fontSize: '0.78rem' }}>
                    Brand
                  </label>
                  <select
                    id="search-brand"
                    className="form-control"
                    name="brand"
                    value={filters.brand}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, brand: e.target.value }))
                    }
                  >
                    <option value="all">All Brands</option>
                    <option value="porsche">Porsche</option>
                    <option value="tesla">Tesla</option>
                    <option value="lamborghini">Lamborghini</option>
                    <option value="audi">Audi</option>
                    <option value="bmw">BMW</option>
                    <option value="mercedes">Mercedes-AMG</option>
                    <option value="ferrari">Ferrari</option>
                    <option value="mclaren">McLaren</option>
                    <option value="bentley">Bentley</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="search-condition" style={{ fontSize: '0.78rem' }}>
                    Condition
                  </label>
                  <select
                    id="search-condition"
                    className="form-control"
                    name="condition"
                    value={filters.condition}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, condition: e.target.value }))
                    }
                  >
                    <option value="all">New &amp; Certified</option>
                    <option value="new">Brand New Allocation</option>
                    <option value="cpo">Certified Pre-Owned</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="search-price" style={{ fontSize: '0.78rem' }}>
                    Price Range
                  </label>
                  <select
                    id="search-price"
                    className="form-control"
                    name="price"
                    value={filters.price}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, price: e.target.value }))
                    }
                  >
                    <option value="all">Any Price</option>
                    <option value="under150k">Under $150,000</option>
                    <option value="150k-250k">$150,000 – $250,000</option>
                    <option value="above250k">$250,000+</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="search-body" style={{ fontSize: '0.78rem' }}>
                    Body Type
                  </label>
                  <select
                    id="search-body"
                    className="form-control"
                    name="body"
                    value={filters.body}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, body: e.target.value }))
                    }
                  >
                    <option value="all">All Styles</option>
                    <option value="coupe">Coupe</option>
                    <option value="sedan">Sedan</option>
                    <option value="roadster">Roadster / Convertible</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ height: '48px' }}>
                  Search Fleet
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Featured Purchase Inventory */}
        <section className="section" style={{ paddingTop: '1rem' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-kicker">Verified Showroom Inventory</span>
              <h2 className="section-title">Available for Immediate Acquisition</h2>
            </div>

            {showcaseCars.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                <p className="card-text" style={{ marginBottom: '1rem' }}>
                  No showroom vehicles matched the selected filter criteria.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    const reset = { brand: 'all', condition: 'all', price: 'all', body: 'all' };
                    setFilters(reset);
                    setAppliedFilters(reset);
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid-3">
                {showcaseCars.map((car) => (
                  <article key={car.id} className="car-card">
                    <div className="car-card-media">
                      <img src={car.image} alt={car.title} />
                      <span className="car-card-brand">{car.brand}</span>
                      <span className="car-card-price-tag">{car.price}</span>
                    </div>
                    <div className="car-card-body">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '0.4rem',
                        }}
                      >
                        <span className="badge badge-primary">{car.purchaseBadge}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          Year: {car.purchaseYear}
                        </span>
                      </div>
                      <h3 className="car-card-title">{car.title}</h3>

                      <div
                        style={{
                          fontSize: '0.88rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.6,
                          marginBottom: '1.25rem',
                        }}
                      >
                        <div>
                          • <strong>Mileage:</strong> {car.purchaseMileage}
                        </div>
                        <div>
                          • <strong>Transmission:</strong> {car.purchaseTransmission}
                        </div>
                        <div>
                          • <strong>Fuel:</strong> {car.purchaseFuel}
                        </div>
                        <div>
                          • <strong>Location:</strong> {car.purchaseLocation}
                        </div>
                      </div>

                      <a
                        href="#purchase-form"
                        className="btn btn-primary btn-block"
                        onClick={(e) => handleInquireClick(e, car.id)}
                      >
                        Inquire to Purchase &darr;
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Finance & Lease Estimation Section */}
        <section className="section section-dark-band">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">Finance &amp; Lease Overview</span>
              <h2 className="section-title">Transparent Ownership Estimates</h2>
              <p className="section-desc centered">
                Explore representative financing structures designed with leading luxury automotive banking partners.
              </p>
            </div>

            <div className="grid-3">
              <div className="card">
                <span className="card-number">36 Mo</span>
                <h3 className="card-title">Premier Lease</h3>
                <p className="card-text">
                  Ideal for drivers who prefer upgrading to newer allocations every 3 years with full factory warranty coverage.
                </p>
                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.9rem',
                  }}
                >
                  <div>
                    • <strong>Down Payment:</strong> 15% – 20%
                  </div>
                  <div>
                    • <strong>Annual Mileage:</strong> Up to 10,000 mi
                  </div>
                  <div>
                    • <strong>End of Term:</strong> Purchase Option / Return
                  </div>
                </div>
              </div>

              <div className="card">
                <span className="card-number">60 Mo</span>
                <h3 className="card-title">Traditional Ownership</h3>
                <p className="card-text">
                  Structured loan amortizations tailored to permanent collectors with competitive luxury APR rates.
                </p>
                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.9rem',
                  }}
                >
                  <div>
                    • <strong>Down Payment:</strong> 10% – 25%
                  </div>
                  <div>
                    • <strong>APR:</strong> Starting from 4.9% fixed
                  </div>
                  <div>
                    • <strong>Title:</strong> Full unencumbered ownership
                  </div>
                </div>
              </div>

              <div className="card">
                <span className="card-number">Cash</span>
                <h3 className="card-title">Direct Wire Purchase</h3>
                <p className="card-text">
                  Expedited same-day closing, title transfer, and enclosed door-to-door flatbed delivery across India and worldwide.
                </p>
                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.9rem',
                  }}
                >
                  <div>
                    • <strong>Turnaround:</strong> 24–48 Hours
                  </div>
                  <div>
                    • <strong>Benefits:</strong> Complimentary Track Pass
                  </div>
                  <div>
                    • <strong>Transport:</strong> Included
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Request Purchase Information Form */}
        <section className="section" id="purchase-form">
          <div className="container container-narrow">
            <div className="form-card">
              <div className="section-header centered">
                <span className="section-kicker">Acquisition Request</span>
                <h2 className="section-title">Request Purchase Information</h2>
                <p className="section-desc centered">
                  Submit your vehicle interest for a formal quotation, window sticker review, or customized finance schedule.
                </p>
              </div>

              <div className="demo-badge-banner">
                <span>ℹ️</span>
                <div>
                  <strong>Academic Demo Notice:</strong> AutoDrive is an educational student showcase. No real purchase transactions or binding contracts occur.
                </div>
              </div>

              {submitted && (
                <div
                  className="demo-badge-banner"
                  role="status"
                  style={{ borderColor: 'rgba(16, 185, 129, 0.35)' }}
                >
                  <span>✓</span>
                  <div>
                    <strong>Purchase Inquiry Logged:</strong> Our private acquisition desk has received your demonstration inquiry.
                  </div>
                </div>
              )}

              <form onSubmit={handlePurchaseSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="purchase-name">Full Name *</label>
                    <input
                      type="text"
                      id="purchase-name"
                      className="form-control"
                      name="name"
                      placeholder="e.g. Aryan Sharma"
                      required
                      value={purchaseForm.name}
                      onChange={(e) =>
                        setPurchaseForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="purchase-email">Email Address *</label>
                    <input
                      type="email"
                      id="purchase-email"
                      className="form-control"
                      name="email"
                      placeholder="e.g. aryan@example.com"
                      required
                      value={purchaseForm.email}
                      onChange={(e) =>
                        setPurchaseForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="purchase-phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="purchase-phone"
                      className="form-control"
                      name="phone"
                      placeholder="e.g. +91 98765 43210"
                      required
                      value={purchaseForm.phone}
                      onChange={(e) =>
                        setPurchaseForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="purchase-car">Vehicle of Interest *</label>
                    <select
                      id="purchase-car"
                      className="form-control"
                      name="car"
                      required
                      value={purchaseForm.car}
                      onChange={(e) =>
                        setPurchaseForm((prev) => ({ ...prev, car: e.target.value }))
                      }
                    >
                      {CARS_DATA.map((car) => (
                        <option key={car.id} value={car.id}>
                          {car.title} ({car.price})
                        </option>
                      ))}
                      <option value="custom">Custom Factory Allocation / Sourcing</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="purchase-structure">Preferred Structure</label>
                    <select
                      id="purchase-structure"
                      className="form-control"
                      name="structure"
                      value={purchaseForm.structure}
                      onChange={(e) =>
                        setPurchaseForm((prev) => ({ ...prev, structure: e.target.value }))
                      }
                    >
                      <option value="finance">Structured Financing (36–60 Months)</option>
                      <option value="lease">Executive Lease</option>
                      <option value="cash">Outright Purchase</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="purchase-timeframe">Purchase Timeframe</label>
                    <select
                      id="purchase-timeframe"
                      className="form-control"
                      name="timeframe"
                      value={purchaseForm.timeframe}
                      onChange={(e) =>
                        setPurchaseForm((prev) => ({ ...prev, timeframe: e.target.value }))
                      }
                    >
                      <option value="immediate">Immediate (Ready in Showroom)</option>
                      <option value="30days">Within 30 Days</option>
                      <option value="future">Planning for next 3–6 Months</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="purchase-tradein">Trade-In Vehicle Details (Optional)</label>
                  <input
                    type="text"
                    id="purchase-tradein"
                    className="form-control"
                    name="tradein"
                    placeholder="e.g. 2023 BMW M3 Competition, 12,000 miles"
                    value={purchaseForm.tradein}
                    onChange={(e) =>
                      setPurchaseForm((prev) => ({ ...prev, tradein: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="purchase-notes">Additional Inquiries</label>
                  <textarea
                    id="purchase-notes"
                    className="form-control"
                    name="notes"
                    placeholder="Specify any factory options, color preferences, or delivery requests..."
                    value={purchaseForm.notes}
                    onChange={(e) =>
                      setPurchaseForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Submit Purchase Inquiry &rarr;
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="full" topLinkTo="#top" />
    </>
  );
}
