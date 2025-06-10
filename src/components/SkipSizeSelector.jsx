import React, { useState, useEffect } from 'react';
import { Calendar, AlertCircle, Recycle, Home, Car } from 'lucide-react';
import SkipCard from './SkipCard';
import SelectionSummary from './SelectionSummary';

const SkipSizeSelector = () => {
  const [selectedSkip, setSelectedSkip] = useState(null);
  const [skips, setSkips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sample data as fallback if API fails
  const skipData = [
    {
      id: 17933,
      size: 4,
      hire_period_days: 14,
      price_before_vat: 278,
      vat: 20,
      allowed_on_road: true,
      allows_heavy_waste: true
    },
    {
      id: 17934,
      size: 6,
      hire_period_days: 14,
      price_before_vat: 305,
      vat: 20,
      allowed_on_road: true,
      allows_heavy_waste: true
    },
    {
      id: 17935,
      size: 8,
      hire_period_days: 14,
      price_before_vat: 375,
      vat: 20,
      allowed_on_road: true,
      allows_heavy_waste: true
    },
    {
      id: 17936,
      size: 10,
      hire_period_days: 14,
      price_before_vat: 400,
      vat: 20,
      allowed_on_road: false,
      allows_heavy_waste: false
    },
    {
      id: 17937,
      size: 12,
      hire_period_days: 14,
      price_before_vat: 439,
      vat: 20,
      allowed_on_road: false,
      allows_heavy_waste: false
    },
    {
      id: 17938,
      size: 14,
      hire_period_days: 14,
      price_before_vat: 470,
      vat: 20,
      allowed_on_road: false,
      allows_heavy_waste: false
    },
    {
      id: 17939,
      size: 16,
      hire_period_days: 14,
      price_before_vat: 496,
      vat: 20,
      allowed_on_road: false,
      allows_heavy_waste: false
    },
    {
      id: 15124,
      size: 20,
      hire_period_days: 14,
      price_before_vat: 992,
      vat: 20,
      allowed_on_road: false,
      allows_heavy_waste: true
    },
    {
      id: 15125,
      size: 40,
      hire_period_days: 14,
      price_before_vat: 992,
      vat: 20,
      allowed_on_road: false,
      allows_heavy_waste: false
    }
  ];

  useEffect(() => {
    const fetchSkips = async () => {
      try {
        const response = await fetch('https://app.wewantwaste.co.uk/api/skips/by-location?postcode=NR32&area=Lowestoft');

        if (!response.ok) {
          const errorMsg = `API request failed with status ${response.status}`;
          console.error(errorMsg);
          throw new Error(errorMsg);
        }

        const data = await response.json();
        setSkips(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching skip data:', err);
        setError('Failed to load skip options. Please try again later.');
        setLoading(false);

        // Fallback to sample data if API fails
        setTimeout(() => {
          setSkips(skipData);
          setError(null);
        }, 2000);
      }
    };

    fetchSkips();
  }, [skipData]); // Added skipData as a dependency

  const calculateTotalPrice = (priceBeforeVat, vat) => {
    return Math.round(priceBeforeVat * (1 + vat / 100));
  };

  const getSkipDescription = (size) => {
    const descriptions = {
      4: "Perfect for small garden cleanups and minor home projects",
      6: "Ideal for bathroom renovations and small construction work",
      8: "Great for kitchen renovations and medium garden waste",
      10: "Perfect for large home renovations and office clearouts",
      12: "Ideal for major construction and large garden projects",
      14: "Great for commercial projects and house clearances",
      16: "Perfect for major renovations and construction sites",
      20: "Industrial grade for large commercial projects",
      40: "Maximum capacity for major construction work"
    };
    return descriptions[size] || "Suitable for various waste disposal needs";
  };

  const getCapacityEquivalent = (size) => {
    const equivalents = {
      4: "≈ 40 bin bags",
      6: "≈ 60 bin bags",
      8: "≈ 80 bin bags",
      10: "≈ 100 bin bags",
      12: "≈ 120 bin bags",
      14: "≈ 140 bin bags",
      16: "≈ 160 bin bags",
      20: "≈ 200 bin bags",
      40: "≈ 400 bin bags"
    };
    return equivalents[size] || "";
  };

  const renderFeatures = (skip) => (
    <>
      <div className="flex items-center gap-3">
        <Calendar className="w-4 h-4 text-primary-500" />
        <span className="text-sm text-neutral-700">{skip.hire_period_days} days hire period</span>
      </div>

      <div className="flex items-center gap-3">
        {skip.allowed_on_road ? (
          <>
            <Car className="w-4 h-4 text-primary-500" />
            <span className="text-sm text-neutral-700">Road placement allowed</span>
          </>
        ) : (
          <>
            <Home className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-neutral-700">Private property only</span>
          </>
        )}
      </div>

      {skip.allows_heavy_waste && (
        <div className="flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-secondary-500" />
          <span className="text-sm text-neutral-700">Heavy waste accepted</span>
        </div>
      )}
    </>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-neutral-600 font-medium">Loading skip options...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <Recycle className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">Choose Your Skip Size</h1>
          </div>
          <p className="text-neutral-600 text-sm sm:text-base">Garden waste collection for LE10 1SH • Select the perfect size for your project</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Skip Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {skips.map((skip) => (
            <SkipCard
              key={skip.id}
              skip={skip}
              isSelected={selectedSkip?.id === skip.id}
              onSelect={setSelectedSkip}
              renderFeatures={renderFeatures}
              calculateTotalPrice={calculateTotalPrice}
              getCapacityEquivalent={getCapacityEquivalent}
              getSkipDescription={getSkipDescription}
            />
          ))}
        </div>

        {/* Selected Skip Summary */}
        <SelectionSummary
          selectedSkip={selectedSkip}
          calculateTotalPrice={calculateTotalPrice}
        />

        {/* Info Panel */}
        <div className="mt-8 bg-secondary-50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-3">Need Help Choosing?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-secondary-800">
            <div>
              <h4 className="font-medium mb-2">Small Projects (4-8 yards)</h4>
              <p>Garden clearance, bathroom renovation, small DIY projects</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Large Projects (10-20 yards)</h4>
              <p>House clearance, major renovations, construction work</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkipSizeSelector;
