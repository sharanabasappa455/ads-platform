'use client';
import { 
    Globe, 
    CheckCircle2, 
    AlertCircle, 
    ExternalLink,
    ShieldCheck,
    Lock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const platforms = [
    { id: 'meta', name: 'Meta (Facebook/Instagram)', icon: 'M', connected: true, lastSync: '2 hours ago' },
    { id: 'google', name: 'Google Ads', icon: 'G', connected: true, lastSync: '1 day ago' },
    { id: 'tiktok', name: 'TikTok', icon: 'T', connected: false },
    { id: 'linkedin', name: 'LinkedIn', icon: 'L', connected: true, lastSync: '5 mins ago' },
    { id: 'x', name: 'X (Twitter)', icon: 'X', connected: false },
    { id: 'snapchat', name: 'Snapchat', icon: 'S', connected: false },
    { id: 'reddit', name: 'Reddit', icon: 'R', connected: false },
    { id: 'pinterest', name: 'Pinterest', icon: 'P', connected: false },
];

export default function Integrations() {
    return (
        <div className="p-8 max-w-6xl mx-auto space-y-12">
            <header className="flex justify-between items-end">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold">Integrations</h1>
                    <p className="text-zinc-400">Connect and manage your ad platform accounts securely.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    Securely encrypted with AES-256
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {platforms.map((p, i) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        key={p.id}
                        className={cn(
                            "group p-6 rounded-2xl border transition-all relative overflow-hidden",
                            p.connected 
                                ? "bg-zinc-900 border-zinc-800" 
                                : "bg-zinc-950 border-zinc-800 border-dashed"
                        )}
                    >
                        {p.connected && (
                            <div className="absolute top-0 right-0 p-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                            </div>
                        )}

                        <div className="flex items-start justify-between mb-6">
                            <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-xl font-bold group-hover:scale-110 transition-transform">
                                {p.icon}
                            </div>
                            {p.connected ? (
                                <button className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white transition-colors">
                                    <ExternalLink className="w-4 h-4" />
                                </button>
                            ) : (
                                <Lock className="w-4 h-4 text-zinc-800" />
                            )}
                        </div>

                        <div className="space-y-1">
                            <h3 className="font-bold text-lg">{p.name}</h3>
                            <p className="text-sm text-zinc-500">
                                {p.connected ? `Last synced ${p.lastSync}` : 'Account not connected'}
                            </p>
                        </div>

                        <div className="mt-8">
                            {p.connected ? (
                                <button className="w-full py-2.5 rounded-xl border border-zinc-800 text-sm font-medium hover:bg-zinc-800 transition-colors">
                                    Disconnect
                                </button>
                            ) : (
                                <button className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all active:scale-95 shadow-lg shadow-blue-600/20">
                                    Connect Account
                                </button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-600/20 rounded-3xl p-8 flex items-center justify-between">
                <div className="space-y-2">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-blue-500" />
                        Missing a platform?
                    </h2>
                    <p className="text-zinc-400 max-w-md text-sm">
                        Our unified API is built for extensibility. If you need a platform that isn't listed, our engineering team can add it in 24-48 hours.
                    </p>
                </div>
                <button className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-xl font-semibold hover:border-zinc-700 transition-all">
                    Request Integration
                </button>
            </div>
        </div>
    );
}
