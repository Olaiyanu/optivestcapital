import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend 
} from 'recharts';
import { Users, DollarSign, Activity, ShoppingCart, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../../components/Card';
import AnimatedContainer from '../../components/AnimatedContainer';

const data = [
  { name: 'Jan', sales: 4000, users: 2400 },
  { name: 'Feb', sales: 3000, users: 1398 },
  { name: 'Mar', sales: 2000, users: 9800 },
  { name: 'Apr', sales: 2780, users: 3908 },
  { name: 'May', sales: 1890, users: 4800 },
  { name: 'Jun', sales: 2390, users: 3800 },
  { name: 'Jul', sales: 3490, users: 4300 },
];

const stats = [
  { title: 'Total Users', value: '12,361', icon: Users, change: '+14%', isPositive: true },
  { title: 'Total Sales', value: '$432,210', icon: DollarSign, change: '+23%', isPositive: true },
  { title: 'Active Sessions', value: '1,234', icon: Activity, change: '-5%', isPositive: false },
  { title: 'New Orders', value: '543', icon: ShoppingCart, change: '+8%', isPositive: true },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <AnimatedContainer>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back! Here is what's happening today.</p>
      </AnimatedContainer>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <AnimatedContainer key={idx} delay={idx * 0.1}>
            <Card className="flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.isPositive ? 'bg-primary/10 text-primary' : 'bg-orange-100 text-orange-600 dark:bg-orange-900/20'}`}>
                  <stat.icon size={24} />
                </div>
                <div className={`flex items-center text-sm font-medium ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
                  {stat.change}
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.title}</p>
              </div>
            </Card>
          </AnimatedContainer>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatedContainer delay={0.4} className="h-96">
          <Card className="h-full flex flex-col">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Revenue Analytics</h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </AnimatedContainer>

        <AnimatedContainer delay={0.5} className="h-96">
          <Card className="h-full flex flex-col">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">User Activity</h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  />
                  <Legend />
                  <Bar dataKey="users" fill="#22D3EE" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="sales" fill="#6366F1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </AnimatedContainer>
      </div>
    </div>
  );
};

export default Dashboard;