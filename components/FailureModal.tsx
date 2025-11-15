
import React, { useState } from 'react';
import Modal from './common/Modal';
import Button from './common/Button';

interface FailureModalProps {
  onSubmit: (reason: string) => void;
  onCancel: () => void;
}

const FailureModal: React.FC<FailureModalProps> = ({ onSubmit, onCancel }) => {
  const [reason, setReason] = useState('');

  const handleSubmit = () => {
    if (reason.trim()) {
      onSubmit(reason);
    }
  };

  return (
    <Modal title="Contribution Not Approved" onClose={onCancel} show={true}>
      <div className="flex flex-col gap-4">
        <p className="text-dark-text-secondary">
          Unfortunately, your contribution did not meet the 70% approval threshold. Please explain why you believe your contribution was undervalued or what prevented you from contributing more.
        </p>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g., My area of expertise was not the focus of today's discussion..."
          className="w-full h-32 p-3 bg-dark-bg border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-brand-primary focus:outline-none transition"
          rows={4}
        />
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={onCancel}>
            Return to Meeting
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={!reason.trim()}>
            Submit and Leave
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default FailureModal;
