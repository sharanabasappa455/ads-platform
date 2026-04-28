'use client';
import { 
    Activity, 
    BarChart3, 
    Globe, 
    TrendingUp,
    MoreHorizontal,
    ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
    { name: 'Active Campaigns', value: '12', icon: Activity, change: '+2.5%', color: 'text-blue-500' },
    { name: 'Connected Platforms', value: '6', icon: Globe, change: '0%', color: 'text-purple-500' },
    { name: 'Total Ad Spend', value: '$12,450', icon: TrendingUp, change: '+12.3%', color: 'text-emerald-500' },
    { name: 'Avg. Engagement', value: '4.2%', icon: BarChart3, change: '+0.8%', color: 'text-orange-500' },
];

const recentCampaigns = [
    { id: '1', title: 'Summer Sale 2024', status: 'Active', platforms: ['Meta', 'TikTok', 'Google'], budget: '$5,000' },
    { id: '2', title: 'Product Launch X', status: 'Scheduled', platforms: ['LinkedIn', 'X'], budget: '$2,500' },
    { id: '3', title: 'Brand Awareness', status: 'Completed', platforms: ['YouTube', 'Meta'], budget: '$1,200' },
];

export default function Dashboard() {
    return (
        <div className="p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-zinc-400 mt-1">Welcome back. Here's what's happening across your accounts.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={stat.name}
                        className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all group"
                    >
                        <div className="flex justify-between items-start">
                            <div className={cn("p-2 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 transition-colors", stat.color)}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-medium text-emerald-500">{stat.change}</span>
                        </div>
                        <div className="mt-4">
                            <p className="text-sm text-zinc-400">{stat.name}</p>
                            <p className="text-2xl font-bold mt-1">{stat.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold">Recent Campaigns</h2>
                        <button className="text-sm text-blue-500 hover:underline">View all</button>
                    </div>
                    <div className="rounded-xl border border-zinc-800 overflow-hidden">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-zinc-900/50 border-b border-zinc-800">
                                <tr>
                                    <th className="px-6 py-4 font-medium text-zinc-400">Campaign</th>
                                    <th className="px-6 py-4 font-medium text-zinc-400">Status</th>
                                    <th className="px-6 py-4 font-medium text-zinc-400">Platforms</th>
                                    <th className="px-6 py-4 font-medium text-zinc-400">Budget</th>
                                    <th className="px-6 py-4 font-medium text-zinc-400"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {recentCampaigns.map((camp) => (
                                    <tr key={camp.id} className="hover:bg-zinc-900/30 transition-colors group">
                                        <td className="px-6 py-4 font-medium">{camp.title}</td>
                                        <td className="px-6 py-4">
                                            <span className={cn(
                                                "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                                                camp.status === 'Active' ? "bg-emerald-500/10 text-emerald-500" :
                                                camp.status === 'Scheduled' ? "bg-blue-500/10 text-blue-500" :
                                                "bg-zinc-500/10 text-zinc-500"
                                            )}>
                                                {camp.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-zinc-400">{camp.platforms.join(', ')}</td>
                                        <td className="px-6 py-4">{camp.budget}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 hover:bg-zinc-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Integrations</h2>
                    <div className="rounded-xl border border-zinc-800 p-6 space-y-6 bg-gradient-to-br from-zinc-900 to-zinc-950">
                        <p className="text-sm text-zinc-400">Connect more platforms to expand your reach.</p>
                        <div className="space-y-3">
                            {['Meta', 'Google Ads', 'TikTok'].map((p) => (
                                <div key={p} className="flex items-center justify-between p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                                    <span className="text-sm font-medium">{p}</span>
                                    <span className="text-xs text-emerald-500 flex items-center gap-1">
                                        Connected
                                    </span>
                                </div>
                            ))}
                            {['Snapchat', 'Reddit'].map((p) => (
                                <div key={p} className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-dashed border-zinc-800">
                                    <span className="text-sm font-medium text-zinc-500">{p}</span>
                                    <button className="text-xs text-blue-500 font-medium">Connect</button>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all">
                            Manage All Integrations
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper for cn in page
import { cn } from '@/lib/utils';
