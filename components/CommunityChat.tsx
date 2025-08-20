import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Send, 
  MoreVertical, 
  Shield,
  Clock
} from 'lucide-react';

interface Message {
  id: string;
  user: string;
  message: string;
  timestamp: string;
  isAnonymous?: boolean;
  isOwn?: boolean;
}

export function CommunityChat() {
  const [message, setMessage] = useState('');
  
  const messages: Message[] = [
    {
      id: '1',
      user: 'SafeGuard23',
      message: 'Has anyone noticed increased activity near Park Street?',
      timestamp: '10:30 AM',
      isAnonymous: true
    },
    {
      id: '2',
      user: 'CommunityWatch',
      message: 'Yes, I reported it this morning. Police are aware.',
      timestamp: '10:32 AM',
      isAnonymous: true
    },
    {
      id: '3',
      user: 'You',
      message: 'Thanks for keeping everyone informed!',
      timestamp: '10:35 AM',
      isOwn: true
    },
    {
      id: '4',
      user: 'NeighborAlert',
      message: 'Remember to use the anonymous reporting feature for sensitive tips.',
      timestamp: '10:40 AM',
      isAnonymous: true
    }
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage('');
    }
  };

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#003ce0] text-white px-4 py-4 flex items-center gap-3">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="font-semibold">Community Safety Chat</h2>
          <p className="text-blue-100 text-sm">Anonymous • Secure</p>
        </div>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
          <MoreVertical className="w-5 h-5" />
        </Button>
      </div>

      {/* Safety Notice */}
      <Card className="m-4 p-3 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-blue-900">Safe Communication</p>
            <p className="text-blue-700">All messages are encrypted and can be sent anonymously.</p>
          </div>
        </div>
      </Card>

      {/* Messages */}
      <div className="flex-1 px-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.isOwn ? 'flex-row-reverse' : ''}`}>
            {!msg.isOwn && (
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-gray-200 text-gray-600 text-xs">
                  {msg.isAnonymous ? '?' : msg.user[0]}
                </AvatarFallback>
              </Avatar>
            )}
            
            <div className={`max-w-[80%] space-y-1 ${msg.isOwn ? 'items-end' : ''}`}>
              <div className="flex items-center gap-2">
                {!msg.isOwn && (
                  <span className="text-xs font-medium text-gray-600">
                    {msg.isAnonymous ? 'Anonymous User' : msg.user}
                  </span>
                )}
                {msg.isAnonymous && !msg.isOwn && (
                  <Badge variant="secondary" className="text-xs px-1 py-0">
                    <Shield className="w-3 h-3 mr-1" />
                    Anonymous
                  </Badge>
                )}
              </div>
              
              <div className={`px-4 py-2 rounded-2xl ${
                msg.isOwn 
                  ? 'bg-[#003ce0] text-white rounded-br-lg' 
                  : 'bg-gray-100 text-gray-900 rounded-bl-lg'
              }`}>
                <p className="text-sm">{msg.message}</p>
              </div>
              
              <div className={`flex items-center gap-1 text-xs text-gray-500 ${msg.isOwn ? 'justify-end' : ''}`}>
                <Clock className="w-3 h-3" />
                <span>{msg.timestamp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t bg-white">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="resize-none min-h-[44px]"
            />
          </div>
          <Button 
            onClick={handleSendMessage}
            className="bg-[#003ce0] hover:bg-[#002bb8] h-11 w-11 p-0"
            disabled={!message.trim()}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="outline" className="text-xs">
            <Shield className="w-3 h-3 mr-1" />
            Anonymous mode: ON
          </Badge>
        </div>
      </div>
    </div>
  );
}