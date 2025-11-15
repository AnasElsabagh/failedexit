
import React from 'react';

interface ParticipantIconProps {
  name: string;
  avatarUrl: string;
}

const ParticipantIcon: React.FC<ParticipantIconProps> = ({ name, avatarUrl }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-20 h-20 rounded-full overflow-hidden bg-dark-border flex items-center justify-center ring-2 ring-dark-border">
        <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
      </div>
      <span className="text-sm text-dark-text-secondary">{name}</span>
    </div>
  );
};

export default ParticipantIcon;
