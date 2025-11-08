import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

const VoiceQuizControls = ({ isVoiceMode, onToggleVoice, isListening, onStartListening }) => {
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const supported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    setIsSupported(supported);
  }, []);

  if (!isSupported) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
        <p className="text-sm text-yellow-800">
          Voice mode is not supported in your browser. Please use Chrome or Edge.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${isVoiceMode ? 'bg-purple-500' : 'bg-gray-300'}`}>
            {isVoiceMode ? (
              <Volume2 className="w-5 h-5 text-white" />
            ) : (
              <VolumeX className="w-5 h-5 text-gray-600" />
            )}
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">Voice Quiz Mode</h4>
            <p className="text-xs text-gray-600">
              {isVoiceMode ? 'Questions will be read aloud' : 'Voice mode disabled'}
            </p>
          </div>
        </div>
        <button
          onClick={onToggleVoice}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            isVoiceMode
              ? 'bg-purple-600 text-white hover:bg-purple-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {isVoiceMode ? 'Disable' : 'Enable'}
        </button>
      </div>

      {isVoiceMode && (
        <div className="mt-4 pt-4 border-t border-purple-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Click to answer by voice:</span>
            <button
              onClick={onStartListening}
              disabled={isListening}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" />
                  Listening...
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  Speak Answer
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceQuizControls;