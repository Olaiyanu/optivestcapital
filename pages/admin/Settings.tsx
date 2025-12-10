import React from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import AnimatedContainer from '../../components/AnimatedContainer';
import { Save } from 'lucide-react';

const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <AnimatedContainer>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage your profile and application preferences.</p>
      </AnimatedContainer>

      <AnimatedContainer delay={0.2}>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 pb-2 border-b border-slate-200 dark:border-slate-700">Profile Information</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">First Name</label>
                <input type="text" defaultValue="John" className="block w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-dark-2 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2.5 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Last Name</label>
                <input type="text" defaultValue="Doe" className="block w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-dark-2 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2.5 border" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
              <input type="email" defaultValue="admin@optivest.com" className="block w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-dark-2 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2.5 border" />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Bio</label>
               <textarea rows={4} className="block w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-dark-2 text-slate-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2.5 border"></textarea>
            </div>
            <div className="flex justify-end">
              <Button icon={<Save size={18} />} type="submit">Save Changes</Button>
            </div>
          </form>
        </Card>
      </AnimatedContainer>
      
      <AnimatedContainer delay={0.3}>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 pb-2 border-b border-slate-200 dark:border-slate-700">Notifications</h2>
          <div className="space-y-4">
             <div className="flex items-start">
               <div className="flex h-5 items-center">
                 <input id="comments" name="comments" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" defaultChecked />
               </div>
               <div className="ml-3 text-sm">
                 <label htmlFor="comments" className="font-medium text-slate-700 dark:text-slate-300">New Comments</label>
                 <p className="text-slate-500 dark:text-slate-400">Get notified when someones posts a comment on a task.</p>
               </div>
             </div>
             <div className="flex items-start">
               <div className="flex h-5 items-center">
                 <input id="candidates" name="candidates" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" />
               </div>
               <div className="ml-3 text-sm">
                 <label htmlFor="candidates" className="font-medium text-slate-700 dark:text-slate-300">New Users</label>
                 <p className="text-slate-500 dark:text-slate-400">Get notified when a new user registers.</p>
               </div>
             </div>
          </div>
        </Card>
      </AnimatedContainer>
    </div>
  );
};

export default SettingsPage;