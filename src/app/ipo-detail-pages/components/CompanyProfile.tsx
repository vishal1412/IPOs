import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CompanyProfileProps {
  about: string;
  founded: string;
  headquarters: string;
  employees: string;
  website: string;
  ceo: string;
}

const CompanyProfile: React.FC<CompanyProfileProps> = ({
  about,
  founded,
  headquarters,
  employees,
  website,
  ceo,
}) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <h2 className="text-xl font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="BuildingOffice2Icon" size={24} />
        Company Profile
      </h2>
      
      <div className="mb-6">
        <h3 className="text-sm font-heading font-semibold text-text-secondary mb-2">About</h3>
        <p className="text-text-primary leading-relaxed">{about}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="CalendarIcon" size={18} className="text-primary" />
            <span className="text-sm font-heading text-text-secondary">Founded</span>
          </div>
          <span className="text-base font-heading font-semibold text-text-primary">{founded}</span>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="MapPinIcon" size={18} className="text-primary" />
            <span className="text-sm font-heading text-text-secondary">Headquarters</span>
          </div>
          <span className="text-base font-heading font-semibold text-text-primary">{headquarters}</span>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="UserGroupIcon" size={18} className="text-primary" />
            <span className="text-sm font-heading text-text-secondary">Employees</span>
          </div>
          <span className="text-base font-heading font-semibold text-text-primary">{employees}</span>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="UserIcon" size={18} className="text-primary" />
            <span className="text-sm font-heading text-text-secondary">CEO</span>
          </div>
          <span className="text-base font-heading font-semibold text-text-primary">{ceo}</span>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border sm:col-span-2">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="GlobeAltIcon" size={18} className="text-primary" />
            <span className="text-sm font-heading text-text-secondary">Website</span>
          </div>
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-heading font-semibold text-primary hover:underline"
          >
            {website}
          </a>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;