import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  UserPlus, 
  Grid3X3,
  ArrowLeft
} from 'lucide-react';

export function EmergencyCall() {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCall = () => {
    if (isCallActive) {
      setIsCallActive(false);
      setCallDuration(0);
    } else {
      setIsCallActive(true);
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-b from-red-50 to-white">
      {/* Header */}
      <div className="px-6 py-4 flex items-center gap-3">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="font-semibold text-gray-900">Emergency Call</h2>
      </div>

      <div className="px-6 space-y-8">
        {/* Emergency Contact Info */}
        <Card className="p-6 text-center space-y-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <Phone className="w-10 h-10 text-red-600" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Emergency Services</h3>
            <p className="text-gray-600">911</p>
            {isCallActive && (
              <div className="mt-2">
                <span className="text-sm font-medium text-green-600">Connected</span>
                <p className="text-xl font-mono text-gray-900 mt-1">{formatTime(callDuration)}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Call Status */}
        <div className="text-center">
          {!isCallActive ? (
            <div className="space-y-2">
              <p className="text-gray-600">Tap the button below to call</p>
              <p className="text-sm text-gray-500">Your location will be shared automatically</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-600 font-medium">Call in progress</span>
              </div>
              <p className="text-sm text-gray-500">Stay on the line with emergency services</p>
            </div>
          )}
        </div>

        {/* Main Call Button */}
        <div className="flex justify-center">
          <Button
            onClick={handleCall}
            className={`w-24 h-24 rounded-full p-0 shadow-lg ${
              isCallActive 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isCallActive ? (
              <PhoneOff className="w-10 h-10 text-white" />
            ) : (
              <Phone className="w-10 h-10 text-white" />
            )}
          </Button>
        </div>

        {/* Call Controls */}
        {isCallActive && (
          <div className="grid grid-cols-4 gap-4">
            <Button
              variant="outline"
              size="lg"
              className="aspect-square p-0"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? (
                <MicOff className="w-6 h-6 text-red-600" />
              ) : (
                <Mic className="w-6 h-6" />
              )}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="aspect-square p-0"
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            >
              {isSpeakerOn ? (
                <Volume2 className="w-6 h-6 text-blue-600" />
              ) : (
                <VolumeX className="w-6 h-6" />
              )}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="aspect-square p-0"
            >
              <UserPlus className="w-6 h-6" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="aspect-square p-0"
            >
              <Grid3X3 className="w-6 h-6" />
            </Button>
          </div>
        )}

        {/* Emergency Tips */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2">Emergency Tips</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Stay calm and speak clearly</li>
            <li>• Provide your exact location</li>
            <li>• Describe the emergency situation</li>
            <li>• Follow dispatcher instructions</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}