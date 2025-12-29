'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatusCheckFormProps {
  onSubmit: (data: { registrar: string; pan: string; applicationNumber: string }) => void;
  registrars: Array<{ id: string; name: string }>;
}

const StatusCheckForm: React.FC<StatusCheckFormProps> = ({ onSubmit, registrars }) => {
  const [formData, setFormData] = useState({
    registrar: '',
    pan: '',
    applicationNumber: '',
  });

  const [errors, setErrors] = useState({
    registrar: '',
    pan: '',
    applicationNumber: '',
  });

  const validatePAN = (pan: string): boolean => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      registrar: '',
      pan: '',
      applicationNumber: '',
    };

    if (!formData.registrar) {
      newErrors.registrar = 'Please select a registrar';
    }

    if (!formData.pan) {
      newErrors.pan = 'PAN number is required';
    } else if (!validatePAN(formData.pan.toUpperCase())) {
      newErrors.pan = 'Invalid PAN format (e.g., ABCDE1234F)';
    }

    if (!formData.applicationNumber) {
      newErrors.applicationNumber = 'Application number is required';
    }

    setErrors(newErrors);

    if (!newErrors.registrar && !newErrors.pan && !newErrors.applicationNumber) {
      onSubmit({
        ...formData,
        pan: formData.pan.toUpperCase(),
      });
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-minimal border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="MagnifyingGlassIcon" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-heading font-bold text-text-primary">
            Check Allotment Status
          </h3>
          <p className="text-sm text-text-secondary">
            Enter your details to check IPO allotment status
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="registrar" className="block text-sm font-heading font-medium text-text-primary mb-2">
            Select Registrar *
          </label>
          <div className="relative">
            <select
              id="registrar"
              value={formData.registrar}
              onChange={(e) => handleChange('registrar', e.target.value)}
              className={`w-full px-4 py-3 bg-background border rounded-md text-sm font-body text-text-primary appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 ${
                errors.registrar ? 'border-error' : 'border-border'
              }`}
            >
              <option value="">Choose a registrar</option>
              {registrars.map((reg) => (
                <option key={reg.id} value={reg.id}>
                  {reg.name}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <Icon name="ChevronDownIcon" size={20} className="text-text-secondary" />
            </div>
          </div>
          {errors.registrar && (
            <p className="mt-1 text-xs text-error flex items-center space-x-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              <span>{errors.registrar}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pan" className="block text-sm font-heading font-medium text-text-primary mb-2">
            PAN Number *
          </label>
          <input
            type="text"
            id="pan"
            value={formData.pan}
            onChange={(e) => handleChange('pan', e.target.value.toUpperCase())}
            placeholder="ABCDE1234F"
            maxLength={10}
            className={`w-full px-4 py-3 bg-background border rounded-md text-sm font-mono text-text-primary placeholder-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 ${
              errors.pan ? 'border-error' : 'border-border'
            }`}
          />
          {errors.pan && (
            <p className="mt-1 text-xs text-error flex items-center space-x-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              <span>{errors.pan}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="applicationNumber" className="block text-sm font-heading font-medium text-text-primary mb-2">
            Application Number *
          </label>
          <input
            type="text"
            id="applicationNumber"
            value={formData.applicationNumber}
            onChange={(e) => handleChange('applicationNumber', e.target.value)}
            placeholder="Enter your application number"
            className={`w-full px-4 py-3 bg-background border rounded-md text-sm font-mono text-text-primary placeholder-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 ${
              errors.applicationNumber ? 'border-error' : 'border-border'
            }`}
          />
          {errors.applicationNumber && (
            <p className="mt-1 text-xs text-error flex items-center space-x-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              <span>{errors.applicationNumber}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-md text-sm font-heading font-semibold hover:bg-primary/90 transition-all duration-300 shadow-minimal hover:shadow-premium hover:-translate-y-0.5 flex items-center justify-center space-x-2"
        >
          <Icon name="MagnifyingGlassIcon" size={18} />
          <span>Check Status</span>
        </button>
      </div>

      <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/20">
        <div className="flex items-start space-x-2">
          <Icon name="InformationCircleIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
          <div className="text-xs text-text-secondary">
            <p className="font-heading font-semibold text-text-primary mb-1">Quick Tip:</p>
            <p>Your application number can be found in the confirmation email or SMS received after applying for the IPO.</p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default StatusCheckForm;