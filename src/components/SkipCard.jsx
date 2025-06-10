import React from 'react';
import { Truck, Check } from 'lucide-react';

const SkipCard = ({
  skip,
  isSelected,
  onSelect,
  renderFeatures,
  calculateTotalPrice,
  getCapacityEquivalent,
  getSkipDescription
}) => {
  const totalPrice = calculateTotalPrice(skip.price_before_vat, skip.vat);

  return (
    <div
      onClick={() => onSelect(skip)}
      className={`relative cursor-pointer group transition-all duration-300 ${
        isSelected
          ? 'ring-2 ring-primary-500 shadow-xl scale-105'
          : 'hover:shadow-lg hover:scale-102'
      }`}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-md">
        {/* Header */}
        <div className={`px-6 py-4 ${isSelected ? 'bg-primary-500' : 'bg-neutral-100'} transition-colors`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                isSelected ? 'bg-white bg-opacity-20' : 'bg-primary-100'
              }`}>
                <Truck className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-primary-600'}`} />
              </div>
              <div>
                <h3 className={`text-xl font-bold ${isSelected ? 'text-white' : 'text-neutral-900'}`}>
                  {skip.size} Yard
                </h3>
                <p className={`text-sm ${isSelected ? 'text-primary-100' : 'text-neutral-500'}`}>
                  {getCapacityEquivalent(skip.size)}
                </p>
              </div>
            </div>
            {isSelected && (
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-primary-500" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
            {getSkipDescription(skip.size)}
          </p>

          {/* Features */}
          <div className="space-y-3 mb-6">
            {renderFeatures(skip)}
          </div>

          {/* Pricing */}
          <div className="border-t pt-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-neutral-500">Total price (inc. VAT)</p>
                <p className="text-2xl font-bold text-neutral-900">£{totalPrice}</p>
              </div>
              <p className="text-xs text-neutral-400">
                £{skip.price_before_vat} + VAT
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkipCard;
