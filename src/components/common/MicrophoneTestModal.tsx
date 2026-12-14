import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, CheckCircle2, AlertCircle, RefreshCw, X, Radio } from 'lucide-react';
import {
  getAudioInputDevices,
  getMicrophoneStream,
  createAudioLevelMeter,
  stopMediaStream,
  parseMediaError,
} from '../../lib/mediaDeviceService';

interface MicrophoneTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDeviceId?: (deviceId: string) => void;
  selectedDeviceId?: string;
}

export const MicrophoneTestModal: React.FC<MicrophoneTestModalProps> = ({
  isOpen,
  onClose,
  onSelectDeviceId,
  selectedDeviceId,
}) => {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [activeDeviceId, setActiveDeviceId] = useState<string>(selectedDeviceId || '');
  const [isTesting, setIsTesting] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoadingDevices, setIsLoadingDevices] = useState(false);

  const testStreamRef = useRef<MediaStream | null>(null);
  const cleanupMeterRef = useRef<{ stop: () => void } | null>(null);

  // Load input devices
  const loadDevices = async () => {
    setIsLoadingDevices(true);
    setErrorMessage(null);
    try {
      const inputs = await getAudioInputDevices();
      setDevices(inputs);
      if (inputs.length > 0 && !activeDeviceId) {
        setActiveDeviceId(inputs[0].deviceId);
      }
    } catch (err: any) {
      console.warn('Failed to load audio devices:', err);
    } finally {
      setIsLoadingDevices(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadDevices();
    } else {
      stopTest();
    }
  }, [isOpen]);

  const startTest = async () => {
    stopTest();
    setErrorMessage(null);
    setIsTesting(true);

    try {
      const stream = await getMicrophoneStream(activeDeviceId || undefined);
      testStreamRef.current = stream;

      // Update devices list now that permission is explicitly granted so labels are populated
      const inputs = await getAudioInputDevices();
      setDevices(inputs);

      cleanupMeterRef.current = createAudioLevelMeter(stream, (level) => {
        setAudioLevel(level);
      });
    } catch (err: any) {
      console.error('[MicrophoneTest]: Failed to start test stream:', err);
      const parsed = parseMediaError(err);
      setErrorMessage(parsed.message);
      setIsTesting(false);
    }
  };

  const stopTest = () => {
    if (cleanupMeterRef.current) {
      cleanupMeterRef.current.stop();
      cleanupMeterRef.current = null;
    }
    if (testStreamRef.current) {
      stopMediaStream(testStreamRef.current);
      testStreamRef.current = null;
    }
    setIsTesting(false);
    setAudioLevel(0);
  };

  const handleDeviceChange = (deviceId: string) => {
    setActiveDeviceId(deviceId);
    onSelectDeviceId?.(deviceId);
    if (isTesting) {
      // Restart test with new device
      setTimeout(() => {
        startTest();
      }, 50);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-[#2B2363] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#7958F5]/10 text-[#7958F5]">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Microphone Test & Diagnostics
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Verify input hardware and live speech levels
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              stopTest();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold">Microphone Notice</p>
                <p className="mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Device Selection */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Input Audio Device
              </label>
              <button
                type="button"
                onClick={loadDevices}
                disabled={isLoadingDevices}
                className="text-[11px] text-[#7958F5] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${isLoadingDevices ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            <select
              value={activeDeviceId}
              onChange={(e) => handleDeviceChange(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
            >
              {devices.length === 0 ? (
                <option value="">Default System Microphone</option>
              ) : (
                devices.map((device, idx) => (
                  <option key={device.deviceId || idx} value={device.deviceId}>
                    {device.label || `Microphone ${idx + 1}`}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Live Audio Level Meter */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#7958F5]" />
                Live Input Meter
              </span>
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {audioLevel}%
              </span>
            </div>

            {/* Level Bar */}
            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
              <div
                className={`h-full transition-all duration-75 rounded-full ${
                  audioLevel > 50
                    ? 'bg-emerald-500'
                    : audioLevel > 15
                    ? 'bg-[#7958F5]'
                    : 'bg-slate-400 dark:bg-slate-600'
                }`}
                style={{ width: `${Math.min(100, audioLevel)}%` }}
              />
            </div>

            {/* Voice Activity Indicator */}
            <div className="flex items-center justify-between text-[11px] pt-1">
              <span className="text-slate-500 dark:text-slate-400">
                {isTesting ? (
                  audioLevel > 15 ? (
                    <span className="text-emerald-500 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Voice Detected & Receiving Signal
                    </span>
                  ) : (
                    <span>Listening for audio input...</span>
                  )
                ) : (
                  <span>Click "Start Test" to begin live input check</span>
                )}
              </span>

              {isTesting && (
                <span className="flex items-center gap-1 font-bold text-emerald-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Live
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50/50 dark:bg-[#130F35]/50 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between">
          <button
            type="button"
            onClick={isTesting ? stopTest : startTest}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
              isTesting
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#7958F5] hover:bg-[#6843f4] text-white'
            }`}
          >
            {isTesting ? (
              <>
                <MicOff className="w-4 h-4" />
                <span>Stop Test</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>Start Microphone Test</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              stopTest();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
