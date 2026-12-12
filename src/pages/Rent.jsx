import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CARS_DATA } from '../data/carsData';

// Dropdown options and rental cards are built from the central CARS_DATA array
const RENT_CAR_OPTIONS = CARS_DATA.map((car) => ({
  value: car.id,
  label: `${car.shortTitle || car.title} (${car.rentDaily}/day)`,
  reserveBtn: `Reserve ${car.shortTitle || car.title} ↓`,
}));

export default function Rent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    car: '',
    pickup_date: '',
    return_date: '',
    location: 'studio-rajpura',
    notes: '',
    terms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'AutoDrive | Luxury Vehicle Rentals';
  }, []);

  const orderedRentCars = CARS_DATA;

  const handleSelectCarAndScroll = (e, carId) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, car: carId }));
    const target = document.getElementById('rental-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main style={{ paddingTop: '76px' }}>
        {/* Rental Hero Banner */}
        <section className="section-sm section-dark-band">
          <div className="container">
            <div className="section-header centered" style={{ marginBottom: 0 }}>
              <span className="section-kicker">Exotic &amp; Performance Fleet</span>
              <h1 className="section-title">Rent the car you want. Drive the experience.</h1>
              <p className="section-desc centered">
                From exhilarating weekend escapes to VIP business arrivals, choose from our certified exotic rental stable with all-inclusive insurance and white-glove delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Rental Fleet Cards */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-kicker">Tiered Rates</span>
              <h2 className="section-title">Available Rental Fleet</h2>
            </div>

            <div className="grid-3">
              {orderedRentCars.map((car) => {
                const optionMeta = RENT_CAR_OPTIONS.find((o) => o.value === car.id);
                return (
                  <article
                    key={car.id}
                    className="card"
                    style={{
                      padding: 0,
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        aspectRatio: '16/10',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={car.image}
                        alt={car.shortTitle || car.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span
                        className="badge badge-primary"
                        style={{ position: 'absolute', top: '1rem', left: '1rem' }}
                      >
                        {car.brand}
                      </span>
                    </div>
                    <div
                      style={{
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        flexGrow: 1,
                      }}
                    >
                      <h3 className="card-title" style={{ marginBottom: '0.25rem' }}>
                        {car.shortTitle || car.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.85rem',
                          color: 'var(--text-muted)',
                          marginBottom: '1.25rem',
                        }}
                      >
                        {car.rentSummary}
                      </p>

                      <div
                        style={{
                          background: 'var(--bg-surface)',
                          padding: '1rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border)',
                          marginBottom: '1.25rem',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.4rem',
                            fontSize: '0.9rem',
                          }}
                        >
                          <span style={{ color: 'var(--text-muted)' }}>Daily Rate:</span>
                          <strong style={{ color: 'var(--primary)' }}>{car.rentDaily} / day</strong>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.4rem',
                            fontSize: '0.9rem',
                          }}
                        >
                          <span style={{ color: 'var(--text-muted)' }}>Weekend (Fri–Sun):</span>
                          <strong>{car.rentWeekend}</strong>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.4rem',
                            fontSize: '0.85rem',
                          }}
                        >
                          <span style={{ color: 'var(--text-muted)' }}>Security Deposit:</span>
                          <span>{car.rentDeposit}</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.85rem',
                          }}
                        >
                          <span style={{ color: 'var(--text-muted)' }}>Included Mileage:</span>
                          <span>{car.rentMileage}</span>
                        </div>
                      </div>

                      <a
                        href="#rental-form"
                        className="btn btn-primary btn-block"
                        style={{ marginTop: 'auto' }}
                        onClick={(e) => handleSelectCarAndScroll(e, car.id)}
                      >
                        {optionMeta ? optionMeta.reserveBtn : `Reserve ${car.title} ↓`}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Rental Reservation Enquiry Form */}
        <section className="section section-dark-band" id="rental-form">
          <div className="container container-narrow">
            <div className="form-card">
              <div className="section-header centered">
                <span className="section-kicker">Reservation Request</span>
                <h2 className="section-title">Submit Rental Enquiry</h2>
                <p className="section-desc centered">
                  Select your desired vehicle and schedule your handover. Our concierge will review your reservation request within two business hours.
                </p>
              </div>

              <div className="demo-badge-banner">
                <span>ℹ️</span>
                <div>
                  <strong>Academic Demo Notice:</strong> This is a frontend university project enquiry form. No actual monetary payments or reservations are processed.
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
                    <strong>Rental Enquiry Submitted:</strong> Our luxury rental desk has logged your demonstration request for {formData.name || 'your booking'}.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="rental-name">Full Name *</label>
                    <input
                      type="text"
                      id="rental-name"
                      className="form-control"
                      name="name"
                      placeholder="e.g. Aryan Sharma"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="rental-email">Email Address *</label>
                    <input
                      type="email"
                      id="rental-email"
                      className="form-control"
                      name="email"
                      placeholder="e.g. aryan@example.com"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="rental-phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="rental-phone"
                      className="form-control"
                      name="phone"
                      placeholder="e.g. +91 98765 43210"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, phone: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="rental-car">Select Vehicle *</label>
                    <select
                      id="rental-car"
                      className="form-control"
                      name="car"
                      required
                      value={formData.car}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, car: e.target.value }))
                      }
                    >
                      <option value="">-- Choose a Vehicle --</option>
                      {RENT_CAR_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="pickup-date">Pickup Date *</label>
                    <input
                      type="date"
                      id="pickup-date"
                      className="form-control"
                      name="pickup_date"
                      required
                      value={formData.pickup_date}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, pickup_date: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="return-date">Return Date *</label>
                    <input
                      type="date"
                      id="return-date"
                      className="form-control"
                      name="return_date"
                      required
                      value={formData.return_date}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, return_date: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="pickup-loc">Pickup &amp; Delivery Location *</label>
                  <select
                    id="pickup-loc"
                    className="form-control"
                    name="location"
                    required
                    value={formData.location}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, location: e.target.value }))
                    }
                  >
                    <option value="studio-rajpura">AutoDrive Studio — Rajpura, Punjab</option>
                    <option value="chandigarh-airport">Chandigarh International Airport (IXC)</option>
                    <option value="delhi-vip">New Delhi VIP Terminal Concierge</option>
                    <option value="doorstep">Doorstep Enclosed Flatbed Delivery</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="rental-notes">Special Requests / Add-ons (Optional)</label>
                  <textarea
                    id="rental-notes"
                    className="form-control"
                    name="notes"
                    placeholder="e.g. Additional driver registration, child seat, chauffeur service..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, notes: e.target.value }))
                    }
                  ></textarea>
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    id="rental-terms"
                    name="terms"
                    required
                    checked={formData.terms}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, terms: e.target.checked }))
                    }
                  />
                  <label htmlFor="rental-terms" className="form-check-label">
                    I confirm that all drivers are at least 25 years of age and hold a valid government-issued driver&apos;s license.
                  </label>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Request Rental Reservation &rarr;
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
