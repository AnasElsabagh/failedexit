
import React from 'react';
import ParticipantIcon from './ParticipantIcon';
import Button from './common/Button';
import { PhoneHangupIcon } from './common/Icons';

interface MeetingUIProps {
  onLeave: () => void;
}

const mockParticipants = [
  { id: 1, name: 'You', avatarUrl: 'https://picsum.photos/seed/you/200' },
  { id: 2, name: 'Alice', avatarUrl: 'https://picsum.photos/seed/alice/200' },
  { id: 3, name: 'Bob', avatarUrl: 'https://picsum.photos/seed/bob/200' },
  { id: 4, name: 'Charlie', avatarUrl: 'https://picsum.photos/seed/charlie/200' },
  { id: 5, name: 'Diana', avatarUrl: 'https://picsum.photos/seed/diana/200' },
];

const MeetingUI: React.FC<MeetingUIProps> = ({ onLeave }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-8 bg-dark-surface rounded-2xl shadow-lg max-w-4xl animate-fade-in">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-dark-text-primary mb-2">Project Sync-Up</h1>
        <p className="text-dark-text-secondary">Meeting in progress...</p>
      </div>
      
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-8 my-12">
        {mockParticipants.map(p => (
          <ParticipantIcon key={p.id} name={p.name} avatarUrl={p.avatarUrl} />
        ))}
      </div>

      <div className="w-full flex justify-center">
        <Button variant="danger" onClick={onLeave}>
          <PhoneHangupIcon className="w-6 h-6" />
          <span>Leave Meeting</span>
        </Button>
      </div>
    </div>
  );
};

export default MeetingUI;
