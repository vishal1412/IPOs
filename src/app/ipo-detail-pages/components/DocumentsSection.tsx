'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Document {
  name: string;
  type: string;
  size: string;
  url: string;
}

interface DocumentsSectionProps {
  documents: Document[];
}

const DocumentsSection: React.FC<DocumentsSectionProps> = ({ documents }) => {
  const handleDownload = (url: string, name: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <h2 className="text-xl font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="DocumentArrowDownIcon" size={24} />
        Documents & Prospectus
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {documents.map((doc, index) => (
          <div
            key={index}
            className="bg-surface rounded-lg p-4 border border-border hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="DocumentTextIcon" size={20} className="text-primary" />
                  <span className="text-base font-heading font-semibold text-text-primary">
                    {doc.name}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <span className="font-mono">{doc.type}</span>
                  <span>•</span>
                  <span className="font-mono">{doc.size}</span>
                </div>
              </div>
              <button
                onClick={() => handleDownload(doc.url, doc.name)}
                className="flex-shrink-0 p-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
                aria-label={`Download ${doc.name}`}
              >
                <Icon name="ArrowDownTrayIcon" size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentsSection;