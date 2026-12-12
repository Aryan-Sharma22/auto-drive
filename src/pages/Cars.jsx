import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { CARS_DATA } from '../data/carsData';

const FILTER_CATEGORIES = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'supercars', label: 'Supercars' },
  { id: 'ev', label: 'Electric & Hybrid' },
  { id: 'gt', label: 'Grand Tourers' },
];

// Counts are calculated from the CARS_DATA array so they never go out of date
const countInCategory = (id) =>
  id === 'all' ? CARS_DATA.length : CARS_DATA.filter((car) => car.categories.includes(id)).length;

export default function Cars() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    document.title = 'AutoDrive | Vehicle Collection';
  }, []);

  const filteredCars = useMemo(() => {
    if (selectedCategory === 'all') return CARS_DATA;
    return CARS_DATA.filter((car) => car.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <>
      <Navbar activeOverride="cars" />

      <main style={{ paddingTop: '76px' }}>
        {/* Header Banner */}
        <section className="section-sm section-dark-band">
          <div className="container">
            <div className="section-header centered" style={{ marginBottom: 0 }}>
              <span className="section-kicker">Showroom Inventory</span>
              <h1 className="section-title">Complete Vehicle Collection</h1>
              <p className="section-desc centered">
                Inspect engineering metrics, filter by powertrain philosophy, and access direct rental, purchase, or private test drive bookings.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter & Cars Grid */}
        <section className="section">
          <div className="container">
            <div className="filter-bar" role="group" aria-label="Filter vehicles by category">
              {FILTER_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    className="filter-pill"
                    aria-pressed={active}
                    style={
                      active
                        ? {
                            background: 'var(--primary)',
                            color: '#FFFFFF',
                            borderColor: 'var(--primary)',
                            boxShadow: '0 6px 20px var(--primary-glow)',
                          }
                        : undefined
                    }
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.label} ({countInCategory(category.id)})
                  </button>
                );
              })}
            </div>

            <div className="grid-3 cars-grid">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} variant="collection" />
              ))}
            </div>
          </div>
        </section>

        {/* Bespoke Consultation Banner */}
        <section className="section-sm section-dark-band">
          <div className="container">
            <div
              className="card"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '2rem',
              }}
            >
              <div>
                <span className="section-kicker" style={{ marginBottom: '0.25rem' }}>
                  Concierge Sourcing
                </span>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>
                  Looking for a custom factory allocation?
                </h2>
                <p className="card-text">
                  Our specialists source limited-production GT cars, bespoke color-to-sample builds, and collector-grade specimens.
                </p>
              </div>
              <Link to="/purchase" className="btn btn-primary">
                Schedule VIP Consultation &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="full" topLinkTo="#top" />
    </>
  );
}
