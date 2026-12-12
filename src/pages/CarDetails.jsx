import React, { useState, useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { CARS_DATA, getCarById } from '../data/carsData';

const TABS = [
  { id: 'overview', label: '01. Overview' },
  { id: 'specs', label: '02. Technical Specifications' },
  { id: 'features', label: '03. Drive & Technology' },
  { id: 'ownership', label: '04. Ownership & Warranty' },
];

export default function CarDetails() {
  const { carId } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Look the car up in the central CARS_DATA array using the URL parameter.
  // If nothing matches we show a Not Found message (no fallback car).
  const selectedCar = getCarById(carId);

  useEffect(() => {
    document.title = selectedCar
      ? `AutoDrive | ${selectedCar.title} Details`
      : 'AutoDrive | Vehicle Not Found';
    setActiveTab('overview'); // start on the first tab when switching cars
  }, [selectedCar]);

  // "/car-details" with no id has nothing to show, so go to the collection
  if (!carId) {
    return <Navigate to="/cars" replace />;
  }

  if (!selectedCar) {
    return (
      <>
        <Navbar activeOverride="cars" />
        <main className="cart-main">
          <section className="cart-section">
            <div className="container">
              <div className="cart-state-card">
                <p className="profile-eyebrow">404 — VEHICLE NOT FOUND</p>
                <h1>We couldn&apos;t find that car</h1>
                <p>
                  There is no vehicle with the ID &quot;{carId}&quot; in our showroom. It may have been
                  removed or the link may be wrong.
                </p>
                <div className="cart-state-actions">
                  <Link className="btn btn-primary" to="/cars">
                    Browse the Collection
                  </Link>
                  <Link className="btn btn-outline" to="/home">
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer variant="compact" />
      </>
    );
  }

  // Similar cars: same category first, then fill up with any other cars
  const otherCars = CARS_DATA.filter((c) => c.id !== selectedCar.id);
  const sameCategory = otherCars.filter((c) =>
    c.categories.some((cat) => cat !== 'all' && selectedCar.categories.includes(cat))
  );
  const similarCars = [...sameCategory, ...otherCars.filter((c) => !sameCategory.includes(c))].slice(0, 3);

  const specRows = [
    ['Brand', selectedCar.brand],
    ['Engine / Powertrain', selectedCar.powertrain],
    ['Horsepower', selectedCar.horsepower],
    ['Fuel Type', selectedCar.fuelType],
    ['Top Speed', selectedCar.topSpeed],
    ['0–60 mph Acceleration', selectedCar.zeroToSixty],
    ['Drivetrain', selectedCar.drivetrain],
    ['Transmission', selectedCar.transmission],
    ['Price', selectedCar.price],
  ];

  return (
    <>
      <Navbar activeOverride="cars" />

      <main style={{ paddingTop: '76px' }}>
        {/* Breadcrumbs */}
        <section style={{ padding: '1.5rem 0 0' }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Link to="/home" style={{ color: 'var(--primary)' }}>
                Home
              </Link>{' '}
              &nbsp;/&nbsp;
              <Link to="/cars" style={{ color: 'var(--primary)' }}>
                Collection
              </Link>{' '}
              &nbsp;/&nbsp;
              <span>{selectedCar.title}</span>
            </nav>
          </div>
        </section>

        {/* Details Hero Grid */}
        <section className="section-sm">
          <div className="container">
            <div className="details-hero-grid">
              <div className="details-media">
                <img src={selectedCar.image} alt={selectedCar.alt || selectedCar.title} />
              </div>

              <div className="details-info">
                <span className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
                  {selectedCar.homeType}
                </span>
                <h1 className="details-title">{selectedCar.title}</h1>
                <p className="details-tagline">
                  {selectedCar.brand} &middot; {selectedCar.powertrain} &middot; {selectedCar.drivetrain}
                </p>

                <p className="card-text" style={{ marginBottom: '1.5rem' }}>
                  {selectedCar.description}
                </p>

                <div className="details-price">
                  Starting at {selectedCar.price}{' '}
                  <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                    (MSRP / Allocation)
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <Link to="/rent" className="btn btn-outline">
                    Rent This Car ({selectedCar.rentDaily}/d)
                  </Link>
                  <Link to="/purchase" className="btn btn-outline">
                    Purchase This Car
                  </Link>
                  <Link to="/test-drive" className="btn btn-primary">
                    Book Test Drive &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats Band */}
        <section className="section-sm section-dark-band">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number">{selectedCar.horsepower}</span>
                <span className="stat-label">Horsepower</span>
                <p className="stat-subtext">{selectedCar.powertrain}</p>
              </div>
              <div className="stat-card">
                <span className="stat-number">
                  {selectedCar.zeroToSixty.replace(' seconds', ' SEC')}
                </span>
                <span className="stat-label">0–60 MPH</span>
                <p className="stat-subtext">{selectedCar.drivetrain}</p>
              </div>
              <div className="stat-card">
                <span className="stat-number">{selectedCar.topSpeed.toUpperCase()}</span>
                <span className="stat-label">Top Speed</span>
                <p className="stat-subtext">{selectedCar.transmission}</p>
              </div>
              <div className="stat-card">
                <span className="stat-number">{selectedCar.fuelType.toUpperCase()}</span>
                <span className="stat-label">Fuel Type</span>
                <p className="stat-subtext">{selectedCar.brand}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Tabs Section */}
        <section className="section">
          <div className="container">
            <div className="css-tabs">
              <div className="tab-nav" role="tablist">
                {TABS.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className="tab-label"
                      style={
                        isSelected
                          ? {
                              color: 'var(--primary)',
                              borderBottomColor: 'var(--primary)',
                            }
                          : undefined
                      }
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="tab-content">
                {activeTab === 'overview' && (
                  <div className="tab-panel" style={{ display: 'block' }}>
                    <div className="grid-2">
                      <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                          About the {selectedCar.title}
                        </h3>
                        <p className="card-text" style={{ marginBottom: '1rem' }}>
                          {selectedCar.description}
                        </p>
                        <p className="card-text">
                          Every unit in the AutoDrive showroom goes through a multi-point inspection and a
                          dynamic road test before delivery.
                        </p>
                      </div>
                      <div className="card">
                        <h4 style={{ marginBottom: '1rem', fontSize: '1.15rem' }}>At a Glance</h4>
                        <ul style={{ display: 'grid', gap: '0.75rem', fontSize: '0.92rem' }}>
                          <li>✓ <strong>Power:</strong> {selectedCar.horsepower}</li>
                          <li>✓ <strong>0–60 mph:</strong> {selectedCar.zeroToSixty}</li>
                          <li>✓ <strong>Top Speed:</strong> {selectedCar.topSpeed}</li>
                          <li>✓ <strong>Rental:</strong> from {selectedCar.rentDaily}/day</li>
                          <li>✓ <strong>Status:</strong> In showroom — ready for test drive</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="tab-panel" style={{ display: 'block' }}>
                    <div className="table-responsive">
                      <table className="compare-table" aria-label={`${selectedCar.title} Technical Specs`}>
                        <tbody>
                          {specRows.map(([label, value]) => (
                            <tr key={label}>
                              <td>
                                <strong>{label}</strong>
                              </td>
                              <td>{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'features' && (
                  <div className="tab-panel" style={{ display: 'block' }}>
                    <div className="grid-3">
                      <div className="card">
                        <span className="card-number">ENGINE</span>
                        <h4 className="card-title">{selectedCar.powertrain}</h4>
                        <p className="card-text">
                          Delivers {selectedCar.horsepower} on {selectedCar.fuelType.toLowerCase()} power for a
                          0–60 mph time of {selectedCar.zeroToSixty}.
                        </p>
                      </div>
                      <div className="card">
                        <span className="card-number">DRIVE</span>
                        <h4 className="card-title">{selectedCar.drivetrain}</h4>
                        <p className="card-text">
                          Paired with a {selectedCar.transmission} transmission for fast, precise gear changes.
                        </p>
                      </div>
                      <div className="card">
                        <span className="card-number">SPEED</span>
                        <h4 className="card-title">{selectedCar.topSpeed} Top Speed</h4>
                        <p className="card-text">
                          Tuned for stability at speed, with sport-calibrated suspension and brakes.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'ownership' && (
                  <div className="tab-panel" style={{ display: 'block' }}>
                    <div className="grid-2">
                      <div className="card">
                        <h4 className="card-title">Warranty &amp; Maintenance Coverage</h4>
                        <p className="card-text" style={{ marginBottom: '1rem' }}>
                          Every AutoDrive vehicle includes a 4-Year / 50,000-Mile Bumper-to-Bumper Factory Warranty alongside 24/7 global roadside concierge support.
                        </p>
                        <Link to="/purchase" className="btn btn-primary btn-sm">
                          Explore Finance &amp; Lease Terms &rarr;
                        </Link>
                      </div>
                      <div className="card">
                        <h4 className="card-title">Short-Term Luxury Rental</h4>
                        <p className="card-text" style={{ marginBottom: '1rem' }}>
                          Not ready to commit? Experience the {selectedCar.title} for a weekend getaway starting at {selectedCar.rentDaily}/day with full comprehensive insurance.
                        </p>
                        <Link to="/rent" className="btn btn-outline btn-sm">
                          View Rental Availability &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Similar Vehicles */}
        <section className="section section-dark-band">
          <div className="container">
            <div className="section-header">
              <span className="section-kicker">Continue Exploring</span>
              <h2 className="section-title">Explore Similar Models</h2>
            </div>

            <div className="grid-3">
              {similarCars.map((car) => (
                <CarCard key={car.id} car={car} variant="similar" />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="full" topLinkTo="#top" />
    </>
  );
}
