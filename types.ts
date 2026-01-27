
export interface TranscriptionEntry {
  role: 'user' | 'agent';
  text: string;
}

export interface CallRecord {
  id: string;
  candidateName: string;
  agentName: string;
  timestamp: Date;
  transcription: TranscriptionEntry[];
}

export enum ConnectionStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  ERROR = 'ERROR'
}
