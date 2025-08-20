import React from 'react';
import { Logo } from './Logo';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  ShieldAlert, 
  Pill, 
  Heart, 
  Zap, 
  MapPin, 
  MessageSquare,
  Bell,
  Menu
} from 'lucide-react';

export function Dashboard() {
  const reportCategories = [
    {
      id: 'drugs',
      title: 'Drug Activity',
      icon: Pill,
      color: 'bg-red-500',
      description: 'Report suspected drug activity'
    },
    {
      id: 'crime',
      title: 'Crime Report',
      icon: ShieldAlert,
      color: 'bg-orange-500',
      description: 'Report criminal activity'
    },
    {
      id: 'medical',
      title: 'Medical Emergency',
      icon: Heart,
      color: 'bg-green-500',
      description: 'Report medical emergencies'
    }
  ];

  const quickActions = [
    { id: 'speed', title: 'Speed Report', icon: Zap },
    { id: 'location', title: 'Share Location', icon: MapPin }
  ];

  return (
    <div className="w-full h-full bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white px-6 py-4 shadow-sm sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <div>
              <h2 className="font-semibold text-gray-900">StaySafe</h2>
              <p className="text-sm text-gray-500">Community Safety</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Welcome Message */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">Stay Protected</h1>
          <p className="text-gray-600">Report incidents to keep your community safe</p>
        </div>

        {/* Report Categories */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Report Incident</h3>
          <div className="grid gap-4">
            {reportCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{category.title}</h4>
                      <p className="text-sm text-gray-500">{category.description}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Report
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.id}
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:bg-blue-50 hover:border-blue-200"
                >
                  <Icon className="w-6 h-6 text-blue-600" />
                  <span className="text-sm">{action.title}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Map Preview */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Nearby Activity</h3>
            <Badge variant="outline">
              <MessageSquare className="w-3 h-3 mr-1" />
              3 reports
            </Badge>
          </div>
          <div className="h-32 bg-blue-50 rounded-lg border-2 border-dashed border-blue-200 flex items-center justify-center">
            <div className="text-center text-blue-600">
              <MapPin className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Interactive Map</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">
            View Full Map
          </Button>
        </Card>

        {/* Extra bottom spacing to ensure content doesn't get cut off by nav */}
        <div className="h-4"></div>
      </div>
    </div>
  );
}