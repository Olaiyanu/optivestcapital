import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { RECENT_ACTIVITIES } from '../../constants';
import Card from '../../components/Card';
import AnimatedContainer from '../../components/AnimatedContainer';

const ActivityLogs: React.FC = () => {
  const getIcon = (type: string) => {
    switch(type) {
      case 'success': return <CheckCircle className="text-green-500" size={20} />;
      case 'warning': return <AlertTriangle className="text-yellow-500" size={20} />;
      case 'error': return <AlertCircle className="text-red-500" size={20} />;
      default: return <Info className="text-blue-500" size={20} />;
    }
  };

  return (
    <div className="space-y-6">
      <AnimatedContainer>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Activity Logs</h1>
        <p className="text-slate-500 dark:text-slate-400">Monitor recent system and user activities.</p>
      </AnimatedContainer>

      <AnimatedContainer delay={0.2}>
        <Card className="overflow-hidden">
          <ul className="divide-y divide-slate-200 dark:divide-slate-700">
            {RECENT_ACTIVITIES.map((log, index) => (
              <li key={log.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getIcon(log.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {log.action}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      by <span className="font-medium text-slate-700 dark:text-slate-300">{log.user}</span>
                    </p>
                  </div>
                  <div className="inline-flex items-center text-sm text-slate-400 dark:text-slate-500">
                    {log.timestamp}
                  </div>
                </div>
              </li>
            ))}
             {/* Fake extra data for scrolling feel */}
             {[...Array(5)].map((_, i) => (
               <li key={`fake-${i}`} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <Info className="text-slate-400" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      Automated system check
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      by <span className="font-medium text-slate-700 dark:text-slate-300">System</span>
                    </p>
                  </div>
                  <div className="inline-flex items-center text-sm text-slate-400 dark:text-slate-500">
                    3 days ago
                  </div>
                </div>
              </li>
             ))}
          </ul>
        </Card>
      </AnimatedContainer>
    </div>
  );
};

export default ActivityLogs;