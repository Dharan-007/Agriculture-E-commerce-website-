import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../common/Modal';
import { Mic, MicOff, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

interface VoiceSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceSearchModal: React.FC<VoiceSearchModalProps> = ({ isOpen, onClose }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigate = useNavigate();

  const suggestedVoiceQueries = [
    'Organic DAP Fertilizer',
    'Tractor rental near me',
    'Basmati Paddy seeds',
    'Spraying Drone',
    'Vermicompost 50kg',
    'Solar Water Pump',
  ];

  useEffect(() => {
    let timer: any;
    if (isOpen) {
      setIsListening(true);
      setTranscript('');
      // Simulate speech recognition transcription for realistic responsive feedback
      timer = setTimeout(() => {
        const randomQuery = suggestedVoiceQueries[Math.floor(Math.random() * suggestedVoiceQueries.length)];
        setTranscript(randomQuery);
        setIsListening(false);
      }, 2200);
    } else {
      setIsListening(false);
      setTranscript('');
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSearch = (query: string) => {
    onClose();
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" title="Voice Search (AgriVoice Assistant)">
      <div className="flex flex-col items-center justify-center py-6 text-center space-y-6">
        {/* Animated Mic Circle */}
        <div className="relative">
          {isListening && (
            <>
              <div className="absolute -inset-4 bg-leaf/20 rounded-full animate-ping pointer-events-none" />
              <div className="absolute -inset-2 bg-leaf/40 rounded-full animate-pulse pointer-events-none" />
            </>
          )}
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-soft-lg transition-all ${
              isListening ? 'bg-forest text-white scale-110' : 'bg-mist dark:bg-dark-cardElevated text-forest'
            }`}
          >
            {isListening ? <Mic className="w-9 h-9 animate-bounce-short text-harvest" /> : <MicOff className="w-8 h-8" />}
          </div>
        </div>

        {/* Status text & simulated recognized speech */}
        <div className="space-y-2 max-w-sm">
          <p className="text-sm font-semibold text-leaf uppercase tracking-wider">
            {isListening ? 'Listening in Hindi, Tamil & English...' : 'Voice Captured!'}
          </p>
          <div className="min-h-[44px] flex items-center justify-center">
            {transcript ? (
              <p className="text-lg font-heading font-bold text-ink dark:text-dark-text border-b-2 border-harvest pb-1">
                "{transcript}"
              </p>
            ) : (
              <p className="text-xs text-ink-light dark:text-dark-textMuted italic">
                Speak anything like "Mahindra Tractor rent" or "IFFCO Urea fertilizer"...
              </p>
            )}
          </div>
        </div>

        {/* Action button if speech detected */}
        {transcript && (
          <Button
            variant="harvest"
            size="lg"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => handleSearch(transcript)}
            className="w-full"
          >
            Search for "{transcript}"
          </Button>
        )}

        {/* Quick Suggestion Chips */}
        <div className="pt-4 border-t border-mist dark:border-dark-border w-full text-left space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted dark:text-dark-textMuted">
            <Sparkles className="w-3.5 h-3.5 text-harvest" />
            <span>Or try asking for:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedVoiceQueries.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSearch(q)}
                className="text-xs bg-mist-light dark:bg-dark-cardElevated hover:bg-forest-50 dark:hover:bg-forest-950 border border-mist-dark dark:border-dark-border px-2.5 py-1 rounded-pill text-ink dark:text-dark-text transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
