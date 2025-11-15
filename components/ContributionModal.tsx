
import React, { useState } from 'react';
import Modal from './common/Modal';
import Button from './common/Button';

interface ContributionModalProps {
  onSubmit: (contribution: string) => void;
  onCancel: () => void;
}

const ContributionModal: React.FC<ContributionModalProps> = ({ onSubmit, onCancel }) => {
  const [contribution, setContribution] = useState('');

  const handleSubmit = () => {
    if (contribution.trim()) {
      onSubmit(contribution);
    }
  };

  return (
    <Modal title="Leaving so soon?" onClose={onCancel} show={true}>
      <div className="flex flex-col gap-4">
        <p className="text-dark-text-secondary">
          Before you go, please briefly explain your key contributions to this meeting. Your response will be reviewed by the other participants.
        </p>
        <textarea
          value={contribution}
          onChange={(e) => setContribution(e.target.value)}
          placeholder="e.g., I provided the key user insights for the new feature..."
          className="w-full h-32 p-3 bg-dark-bg border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-brand-primary focus:outline-none transition"
          rows={4}
        />
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={onCancel}>
            Stay in Meeting
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={!contribution.trim()}>
            Submit for Review
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ContributionModal;
