import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Filter, 
  MapPin, 
  Navigation, 
  Layers,
  AlertTriangle,
  Pill,
  Heart,
  ShieldAlert,
  Plus,
  Minus,
  LocateFixed,
  Eye,
  EyeOff
} from 'lucide-react';

interface Incident {
  id: string;
  type: 'drug' | 'crime' | 'medical';
  lat: number;
  lng: number;
  severity: 'low' | 'medium' | 'high';
  time: string;
  description: string;
  position: { x: number; y: number };
}

export function MapTracker() {
  const [activeFilters, setActiveFilters] = useState<string[]>(['drug', 'crime', 'medical']);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [showIncidentList, setShowIncidentList] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(14);

  const incidents: Incident[] = [
    {
      id: '1',
      type: 'drug',
      lat: 40.7589,
      lng: -73.9851,
      severity: 'high',
      time: '2 hours ago',
      description: 'Suspicious drug activity reported',
      position: { x: 25, y: 30 }
    },
    {
      id: '2',
      type: 'crime',
      lat: 40.7614,
      lng: -73.9776,
      severity: 'medium',
      time: '4 hours ago',
      description: 'Theft reported in the area',
      position: { x: 70, y: 45 }
    },
    {
      id: '3',
      type: 'medical',
      lat: 40.7505,
      lng: -73.9934,
      severity: 'high',
      time: '1 hour ago',
      description: 'Medical emergency assistance needed',
      position: { x: 45, y: 70 }
    },
    {
      id: '4',
      type: 'drug',
      lat: 40.7555,
      lng: -73.9800,
      severity: 'low',
      time: '6 hours ago',
      description: 'Suspicious behavior reported',
      position: { x: 60, y: 25 }
    },
    {
      id: '5',
      type: 'crime',
      lat: 40.7620,
      lng: -73.9900,
      severity: 'high',
      time: '30 minutes ago',
      description: 'Break-in attempt reported',
      position: { x: 35, y: 55 }
    }
  ];

  const filterOptions = [
    { id: 'drug', label: 'Drugs', icon: Pill, color: 'bg-red-500' },
    { id: 'crime', label: 'Crime', icon: ShieldAlert, color: 'bg-orange-500' },
    { id: 'medical', label: 'Medical', icon: Heart, color: 'bg-green-500' }
  ];

  const toggleFilter = (filterId: string) => {
    setActiveFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-500 bg-red-500';
      case 'medium': return 'border-yellow-500 bg-yellow-500';
      case 'low': return 'border-green-500 bg-green-500';
      default: return 'border-gray-500 bg-gray-500';
    }
  };

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case 'drug': return Pill;
      case 'crime': return ShieldAlert;
      case 'medical': return Heart;
      default: return AlertTriangle;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'drug': return 'bg-red-500';
      case 'crime': return 'bg-orange-500';
      case 'medical': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredIncidents = incidents.filter(incident => activeFilters.includes(incident.type));

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b flex items-center gap-3 flex-shrink-0 z-10">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="font-semibold text-gray-900">Live Map</h2>
          <p className="text-sm text-gray-500">{filteredIncidents.length} active incidents</p>
        </div>
        <Button variant="outline" size="icon">
          <LocateFixed className="w-5 h-5" />
        </Button>
        <Button variant="outline" size="icon">
          <Layers className="w-5 h-5" />
        </Button>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 border-b bg-white flex-shrink-0 z-10">
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilters.includes(filter.id);
            return (
              <Button
                key={filter.id}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => toggleFilter(filter.id)}
                className={`flex items-center gap-2 ${isActive ? filter.color : ''}`}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Map Area */}
        <div className="flex-1 relative bg-gray-100">
          {/* Grid Pattern to simulate map */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#003ce0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Streets */}
          <div className="absolute inset-0">
            <div className="absolute w-full h-1 bg-gray-300 top-1/4"></div>
            <div className="absolute w-full h-1 bg-gray-300 top-1/2"></div>
            <div className="absolute w-full h-1 bg-gray-300 top-3/4"></div>
            <div className="absolute w-1 h-full bg-gray-300 left-1/4"></div>
            <div className="absolute w-1 h-full bg-gray-300 left-1/2"></div>
            <div className="absolute w-1 h-full bg-gray-300 left-3/4"></div>
          </div>

          {/* Incident Pins */}
          {filteredIncidents.map((incident) => {
            const Icon = getIncidentIcon(incident.type);
            const isSelected = selectedIncident?.id === incident.id;
            return (
              <div
                key={incident.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
                style={{ 
                  left: `${incident.position.x}%`, 
                  top: `${incident.position.y}%` 
                }}
                onClick={() => setSelectedIncident(incident)}
              >
                {/* Pin Shadow */}
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-black opacity-20 rounded-full blur-sm"></div>
                
                {/* Pin */}
                <div className={`
                  w-8 h-8 rounded-full border-3 border-white shadow-lg flex items-center justify-center
                  ${getTypeColor(incident.type)} 
                  ${isSelected ? 'scale-125 ring-4 ring-blue-300' : 'hover:scale-110'}
                  transition-all duration-200
                `}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                
                {/* Severity Indicator */}
                <div className={`
                  absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white
                  ${getSeverityColor(incident.severity)}
                  ${incident.severity === 'high' ? 'animate-pulse' : ''}
                `}></div>
              </div>
            );
          })}

          {/* User Location */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-30"></div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
            <Button
              variant="outline"
              size="icon"
              className="bg-white shadow-lg"
              onClick={() => setZoomLevel(prev => Math.min(prev + 1, 18))}
            >
              <Plus className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="bg-white shadow-lg"
              onClick={() => setZoomLevel(prev => Math.max(prev - 1, 8))}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="bg-white shadow-lg"
              onClick={() => setShowIncidentList(!showIncidentList)}
            >
              {showIncidentList ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>

          {/* Zoom Level Indicator */}
          <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-1 shadow-lg z-30">
            <span className="text-sm font-medium">Zoom: {zoomLevel}</span>
          </div>

          {/* Selected Incident Popup */}
          {selectedIncident && (
            <div 
              className="absolute transform -translate-x-1/2 bg-white rounded-lg shadow-xl border p-4 max-w-64 z-40"
              style={{ 
                left: `${selectedIncident.position.x}%`, 
                top: `${Math.max(selectedIncident.position.y - 15, 5)}%` 
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <Badge className={`${getTypeColor(selectedIncident.type)} text-white`}>
                  {selectedIncident.type}
                </Badge>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedIncident(null)}
                  className="h-6 w-6 p-0"
                >
                  ×
                </Button>
              </div>
              <h4 className="font-semibold text-sm mb-1">{selectedIncident.description}</h4>
              <p className="text-xs text-gray-500 mb-2">{selectedIncident.time}</p>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {selectedIncident.severity} priority
                </Badge>
                <Button size="sm" className="text-xs h-6">
                  View Details
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Incident List - Collapsible */}
        {showIncidentList && (
          <div className="bg-white border-t flex-shrink-0" style={{ maxHeight: '180px' }}>
            <div className="px-4 py-3 border-b bg-gray-50 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Active Incidents</h3>
              <Badge variant="outline">{filteredIncidents.length}</Badge>
            </div>
            <div className="divide-y overflow-y-auto" style={{ maxHeight: '140px' }}>
              {filteredIncidents.map((incident) => {
                const Icon = getIncidentIcon(incident.type);
                return (
                  <div 
                    key={incident.id} 
                    className={`p-3 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedIncident?.id === incident.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                    onClick={() => setSelectedIncident(incident)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 ${getTypeColor(incident.type)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-3 h-3 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm capitalize">{incident.type}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              incident.severity === 'high' ? 'border-red-500 text-red-700' :
                              incident.severity === 'medium' ? 'border-yellow-500 text-yellow-700' :
                              'border-green-500 text-green-700'
                            }`}
                          >
                            {incident.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1 line-clamp-1">{incident.description}</p>
                        <p className="text-xs text-gray-500">{incident.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}