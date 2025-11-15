import React, { useState, useEffect, useMemo } from 'react';
import { Participant, VoteStatus } from '../types';
import { ThumbsUpIcon, ThumbsDownIcon } from './common/Icons';

interface VotingScreenProps {
  onVoteComplete: (success: boolean) => void;
  contribution: string;
}

const generateParticipants = (): Participant[] => {
  const names = ['Evelyn', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack', 'Kate', 'Leo', 'Mia', 'Noah'];
  return names.map((name, i) => ({
    id: i + 1,
    name,
    avatarUrl: `https://picsum.photos/seed/${name.toLowerCase()}/200`,
    vote: 'pending' as VoteStatus,
  }));
};

// Static counter to alternate results for demo purposes
let voteAttemptCounter = 0;

const VotingScreen: React.FC<VotingScreenProps> = ({ onVoteComplete, contribution }) => {
  const [participants, setParticipants] = useState<Participant[]>(generateParticipants);
  
  // For demo purposes, make the vote fail every other time.
  const targetScore = useMemo(() => {
    const shouldFail = voteAttemptCounter % 2 === 0;
    voteAttemptCounter++; // Increment for the next attempt
    return shouldFail ? 60 : 80; // 60% fails (<70%), 80% succeeds (>=70%)
  }, []);

  useEffect(() => {
    const votingInterval = 500;
    const totalVotes = participants.length;
    let votesCast = 0;

    const upVotesToTarget = Math.ceil(totalVotes * (targetScore / 100));
    
    let upVotesCount = 0;
    
    const shuffledParticipants = [...participants].sort(() => Math.random() - 0.5);

    const voteTimeouts = shuffledParticipants.map((p, index) => {
      return setTimeout(() => {
        setParticipants(current => {
          const newVote: VoteStatus = (upVotesCount < upVotesToTarget) ? 'up' : 'down';
          if (newVote === 'up') upVotesCount++;

          const participantIndex = current.findIndex(cp => cp.id === p.id);
          if (participantIndex !== -1) {
            const updated = [...current];
            updated[participantIndex].vote = newVote;
            return updated;
          }
          return current;
        });

        votesCast++;
        if (votesCast === totalVotes) {
          setTimeout(() => {
            const finalScore = (upVotesCount / totalVotes) * 100;
            onVoteComplete(finalScore >= 70);
          }, 1500);
        }
      }, (index + 1) * votingInterval);
    });

    return () => {
      voteTimeouts.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const upVotes = participants.filter(p => p.vote === 'up').length;
  const downVotes = participants.filter(p => p.vote === 'down').length;
  const totalVotesCast = upVotes + downVotes;
  const approvalPercentage = totalVotesCast > 0 ? Math.round((upVotes / participants.length) * 100) : 0;

  return (
    <div className="w-full max-w-4xl bg-dark-surface p-8 rounded-2xl shadow-lg animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">Awaiting Peer Review</h2>
        <p className="text-dark-text-secondary mt-2">Other participants are voting on your contribution.</p>
        <blockquote className="mt-4 p-4 bg-dark-bg border-l-4 border-brand-primary text-left rounded-r-lg">
          <p className="italic text-dark-text-secondary">"{contribution}"</p>
        </blockquote>
      </div>

      <div className="my-8">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-brand-primary">Approval Rating</span>
          <span className={`font-bold text-2xl ${approvalPercentage >= 70 ? 'text-green-400' : 'text-yellow-400'}`}>{approvalPercentage}%</span>
        </div>
        <div className="w-full bg-dark-bg rounded-full h-4">
          <div
            className="bg-gradient-to-r from-brand-secondary to-brand-primary h-4 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${approvalPercentage}%` }}
          ></div>
        </div>
        <div className="text-center mt-2 text-sm text-dark-text-secondary">A score of 70% is required to leave.</div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-6">
        {participants.map(p => (
          <div key={p.id} className="flex flex-col items-center gap-2">
            <div className="relative">
              <img src={p.avatarUrl} alt={p.name} className="w-20 h-20 rounded-full object-cover ring-2 ring-dark-border" />
              {p.vote !== 'pending' && (
                <div className={`absolute -bottom-2 -right-2 p-1.5 rounded-full ${p.vote === 'up' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {p.vote === 'up' ? <ThumbsUpIcon className="w-4 h-4 text-white" /> : <ThumbsDownIcon className="w-4 h-4 text-white" />}
                </div>
              )}
            </div>
            <span className="text-sm text-dark-text-secondary">{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VotingScreen;