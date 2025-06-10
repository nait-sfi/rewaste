import React from 'react';

const SelectionSummary = ({ selectedSkip, calculateTotalPrice }) => {
  if (!selectedSkip) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-primary-500">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Selection Summary</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <p className="text-sm text-neutral-500">Skip Size</p>
          <p className="font-semibold text-neutral-900">{selectedSkip.size} Yard</p>
        </div>
        <div>
          <p className="text-sm text-neutral-500">Hire Period</p>
          <p className="font-semibold text-neutral-900">{selectedSkip.hire_period_days} Days</p>
        </div>
        <div>
          <p className="text-sm text-neutral-500">Total Price</p>
          <p className="font-semibold text-neutral-900">£{calculateTotalPrice(selectedSkip.price_before_vat, selectedSkip.vat)}</p>
        </div>
      </div>

      <button className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 px-8 rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl">
        Continue to Booking Details
      </button>
    </div>
  );
};

export default SelectionSummary;
