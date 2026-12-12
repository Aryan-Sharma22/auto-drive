import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CARS_DATA } from '../data/carsData';

export default function TestDrive() {
  const [formData, setFormData] = useState({
    car: '',
    date: '',
    time: 'morning',
    experience: 'experienced',
    name: '',
    email: '',
    phone: '',
    special: '',
    terms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'AutoDrive | Private Test Drive';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main style={{ paddingTop: '76px' }}>
        {/* Test Drive Hero Banner */}
        <section className="section-sm section-dark-band">
          <div className="container">
            <div className="section-header centered" style={{ marginBottom: 0 }}>
              <span className="section-kicker">Behind The Wheel</span>
              <h1 className="section-title">Feel the difference.</h1>
              <p className="section-desc centered">
                Numbers and photographs can only tell part of the story. Take the driver&apos;s seat on our curated test loops with a factory-trained copilot.
              </p>
            </div>
          </div>
        </section>

        {/* 4-Step Timeline Process */}
        <section className="section">
          <div className="container">
            <div className="section-header centered">
              <span className="section-kicker">The Experience Roadmap</span>
              <h2 className="section-title">How Your Test Drive Works</h2>
            </div>

            <div className="timeline-grid">
              <div className="timeline-step">
                <span className="timeline-step-num">01</span>
                <h3 className="timeline-step-title">Choose your car</h3>
                <p className="timeline-step-desc">
                  Select your vehicle of interest from our stable of Porsche, Ferrari, Lamborghini, McLaren, Tesla, Audi, BMW, Bentley, or Mercedes-AMG machines.
                </p>
              </div>

              <div className="timeline-step">
                <span className="timeline-step-num">02</span>
                <h3 className="timeline-step-title">Select a time</h3>
                <p className="timeline-step-desc">
                  Pick an uninterrupted 60-minute window tailored to your schedule with dedicated showroom hospitality.
                </p>
              </div>

              <div className="timeline-step">
                <span className="timeline-step-num">03</span>
                <h3 className="timeline-step-title">Visit AutoDrive</h3>
                <p className="timeline-step-desc">
                  Arrive at our Rajpura Studio for a warm espresso, vehicle feature walkthrough, and driving mode briefing.
                </p>
              </div>

              <div className="timeline-step">
                <span className="timeline-step-num">04</span>
                <h3 className="timeline-step-title">Experience the drive</h3>
                <p className="timeline-step-desc">
                  Take the wheel across highway straights, switchbacks, and open road stretches designed to showcase real capability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Test Drive Booking Form Section */}
        <section className="section section-dark-band" id="booking-section">
          <div className="container container-narrow">
            <div className="form-card">
              <div className="section-header centered">
                <span className="section-kicker">Private Reservation</span>
                <h2 className="section-title">Book Your Test Drive</h2>
                <p className="section-desc centered">
                  Complete the reservation form below. Our showroom concierge will confirm your slot via email or phone within a few hours.
                </p>
              </div>

              <div className="demo-badge-banner">
                <span>ℹ️</span>
                <div>
                  <strong>Academic Project Form:</strong> Submitting this booking sends a demonstration reservation to our test drive desk.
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
                    <strong>Test Drive Requested:</strong> Your demonstration slot at AutoDrive Studio, Rajpura has been logged!
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="td-car">Choose Your Car *</label>
                    <select
                      id="td-car"
                      className="form-control"
                      name="car"
                      required
                      value={formData.car}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, car: e.target.value }))
                      }
                    >
                      <option value="">-- Select Performance Car --</option>
                      {CARS_DATA.map((car) => (
                        <option key={car.id} value={car.id}>
                          {car.title} ({car.horsepower} / {car.fuelType})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="td-date">Choose Date *</label>
                    <input
                      type="date"
                      id="td-date"
                      className="form-control"
                      name="date"
                      required
                      value={formData.date}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, date: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="td-time">Choose Preferred Time *</label>
                    <select
                      id="td-time"
                      className="form-control"
                      name="time"
                      required
                      value={formData.time}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, time: e.target.value }))
                      }
                    >
                      <option value="morning">Morning Session (10:30 AM – 11:30 AM)</option>
                      <option value="midday">Midday Session (2:00 PM – 3:00 PM)</option>
                      <option value="afternoon">Afternoon Session (4:30 PM – 5:30 PM)</option>
                      <option value="sunset">Sunset Drive (6:30 PM – 7:30 PM)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="td-experience">Driving Experience Level</label>
                    <select
                      id="td-experience"
                      className="form-control"
                      name="experience"
                      value={formData.experience}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, experience: e.target.value }))
                      }
                    >
                      <option value="experienced">
                        Experienced Sports Car Driver (3+ Years)
                      </option>
                      <option value="intermediate">
                        Intermediate Performance Enthusiast (1–3 Years)
                      </option>
                      <option value="track">Track-Day Certified / Club Racer</option>
                      <option value="new">New to Exotic Vehicles (Chaperoned Only)</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="td-name">Your Full Name *</label>
                    <input
                      type="text"
                      id="td-name"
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
                    <label htmlFor="td-email">Email Address *</label>
                    <input
                      type="email"
                      id="td-email"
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
                    <label htmlFor="td-phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="td-phone"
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
                    <label htmlFor="td-location">Showroom Studio *</label>
                    <input
                      type="text"
                      id="td-location"
                      className="form-control"
                      value="AutoDrive Studio, Rajpura, Punjab"
                      readOnly
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="td-special">Special Request / Focus Area</label>
                  <textarea
                    id="td-special"
                    className="form-control"
                    name="special"
                    placeholder="e.g. Interested in testing launch control, assessing cabin ergonomics, or evaluating highway sound insulation..."
                    value={formData.special}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, special: e.target.value }))
                    }
                  ></textarea>
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    id="td-agree"
                    name="terms"
                    required
                    checked={formData.terms}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, terms: e.target.checked }))
                    }
                  />
                  <label htmlFor="td-agree" className="form-check-label">
                    I confirm that I hold a valid non-probationary driver&apos;s license and agree to comply with AutoDrive safety guidelines during the test drive.
                  </label>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Confirm Test Drive Booking &rarr;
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
