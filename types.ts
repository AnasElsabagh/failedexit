export enum AppState {
  InMeeting,
  Leaving_Step1_Contribute,
  Leaving_Step2_Voting,
  Leaving_Step2_5_SpinningWheel,
  Leaving_Step3_Failed,
  LeftMeeting,
}

export type VoteStatus = 'up' | 'down' | 'pending';

export interface Participant {
  id: number;
  name: string;
  avatarUrl: string;
  vote: VoteStatus;
}