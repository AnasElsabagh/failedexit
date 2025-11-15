import React, { useState, useCallback } from 'react';
import { AppState } from './types';
import MeetingUI from './components/MeetingUI';
import ContributionModal from './components/ContributionModal';
import VotingScreen from './components/VotingScreen';
import FailureModal from './components/FailureModal';
import LeftMeetingScreen from './components/LeftMeetingScreen';
import SpinningWheelScreen from './components/SpinningWheelScreen';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.InMeeting);
  const [contribution, setContribution] = useState('');
  const [reason, setReason] = useState('');

  const handleStartLeaveProcess = useCallback(() => {
    setAppState(AppState.Leaving_Step1_Contribute);
  }, []);

  const handleCancelLeave = useCallback(() => {
    setAppState(AppState.InMeeting);
  }, []);

  const handleSubmitContribution = useCallback((text: string) => {
    setContribution(text);
    setAppState(AppState.Leaving_Step2_Voting);
  }, []);

  const handleVoteComplete = useCallback((success: boolean) => {
    if (success) {
      setAppState(AppState.LeftMeeting);
    } else {
      setAppState(AppState.Leaving_Step2_5_SpinningWheel);
    }
  }, []);

  const handleSpinComplete = useCallback((lucky: boolean) => {
    if (lucky) {
      setAppState(AppState.LeftMeeting);
    } else {
      setAppState(AppState.Leaving_Step3_Failed);
    }
  }, []);

  const handleSubmitFailureReason = useCallback((text: string) => {
    setReason(text);
    setAppState(AppState.LeftMeeting);
  }, []);
  
  const handleJoinNewMeeting = useCallback(() => {
    setContribution('');
    setReason('');
    setAppState(AppState.InMeeting);
  }, []);


  const renderContent = () => {
    switch (appState) {
      case AppState.InMeeting:
        return <MeetingUI onLeave={handleStartLeaveProcess} />;
      case AppState.Leaving_Step1_Contribute:
        return (
          <>
            <MeetingUI onLeave={handleStartLeaveProcess} />
            <ContributionModal
              onSubmit={handleSubmitContribution}
              onCancel={handleCancelLeave}
            />
          </>
        );
      case AppState.Leaving_Step2_Voting:
        return <VotingScreen onVoteComplete={handleVoteComplete} contribution={contribution} />;
      case AppState.Leaving_Step2_5_SpinningWheel:
        return <SpinningWheelScreen onSpinComplete={handleSpinComplete} />;
      case AppState.Leaving_Step3_Failed:
         return (
          <>
            <MeetingUI onLeave={handleStartLeaveProcess} />
            <FailureModal
              onSubmit={handleSubmitFailureReason}
              onCancel={handleCancelLeave}
            />
          </>
        );
      case AppState.LeftMeeting:
        return <LeftMeetingScreen onJoinNewMeeting={handleJoinNewMeeting} />;
      default:
        return <MeetingUI onLeave={handleStartLeaveProcess} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4 font-sans">
      {renderContent()}
    </div>
  );
};

export default App;