/**
 * Provider-neutral 1:1 call manager callback and track state types.
 * Shared by DailyCallManager and LiveKitCallManager so Daily.co has zero
 * type dependency on LiveKit.
 */
export interface CallManagerCallbacks {
  onLocalStream?: (stream: MediaStream | null) => void;
  onRemoteCameraStream: (stream: MediaStream | null) => void;
  onRemoteScreenStream: (stream: MediaStream | null) => void;
  onConnectionStateChange?: (
    state: 'connecting' | 'connected' | 'reconnecting' | 'disconnected' | 'failed'
  ) => void;
  onAudioPlaybackBlocked?: (blocked: boolean) => void;
  onNetworkQualityChange?: (quality: 'HD' | 'Good' | 'Fair') => void;
  onRemoteScreenShareEnded?: () => void;
  onCameraStateChange?: (active: boolean, error?: string) => void;
  onMicStateChange?: (active: boolean, error?: string) => void;
  onRemoteAudioStateChange?: (receiving: boolean) => void;
  onError?: (err: Error) => void;
}

export interface CallTrackState {
  enabled: boolean;
  readyState: MediaStreamTrackState | 'none';
  muted: boolean;
}
