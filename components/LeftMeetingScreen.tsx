
import React from 'react';
import Button from './common/Button';
import { CheckCircleIcon } from './common/Icons';

interface LeftMeetingScreenProps {
  onJoinNewMeeting: () => void;
}

const LeftMeetingScreen: React.FC<LeftMeetingScreenProps> = ({ onJoinNewMeeting }) => {
  return (
    <div className="w-full max-w-md bg-dark-surface p-10 rounded-2xl shadow-lg flex flex-col items-center text-center animate-fade-in">
      <CheckCircleIcon className="w-20 h-20 text-green-500 mb-6" />
      <h2 className="text-3xl font-bold text-dark-text-primary">You have left the meeting.</h2>
      <p className="text-dark-text-secondary mt-3 mb-8">
        Your departure has been logged. Thank you for your participation.
      </p>
      <Button variant="primary" onClick={onJoinNewMeeting}>
        Join Another Meeting
      </Button>
    </div>
  );
};

export default LeftMeetingScreen;
