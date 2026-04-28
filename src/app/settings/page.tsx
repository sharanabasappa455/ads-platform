'use client';
import { 
    User, 
    Bell, 
    Lock, 
    CreditCard, 
    Smartphone,
    Mail,
    Shield,
    ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const sections = [
    { id: 'profile', name: 'Profile', icon: User, description: 'Manage your public profile and account details.' },
    { id: 'security', name: 'Security', icon: Lock, description: 'Update your password and secure your account.' },
    { id: 'notifications', name: 'Notifications', icon: Bell, description: 'Choose how you want to be notified.' },
    { id: 'billing', name: 'Billing', icon: CreditCard, description: 'Manage your subscription and invoices.' },
];

export default function Settings() {
    return (
        <div className="p-8 max-w-5xl mx-auto space-y-12">
            <header className="space-y-1">
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-zinc-400">Manage your account preferences and platform configuration.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <nav className="space-y-1">
                    {sections.map((s) => (
                        <button
                            key={s.id}
                            className={cn(
                                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                s.id === 'profile' 
                                    ? "bg-zinc-900 text-white" 
                                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50"
                            )}
                        >
                            <s.icon className="w-4 h-4" />
                            {s.name}
                        </button>
                    ))}
                </nav>

                <div className="md:col-span-3 space-y-8">
                    <section className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-8">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-2xl font-bold text-white">
                                JD
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">John Doe</h2>
                                <p className="text-zinc-400 text-sm">john@example.com</p>
                                <button className="mt-2 text-xs font-bold text-blue-500 hover:underline">Change Avatar</button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">First Name</label>
                                <input type="text" defaultValue="John" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600/50" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Last Name</label>
                                <input type="text" defaultValue="Doe" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600/50" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                    <input type="email" defaultValue="john@example.com" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600/50" />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all active:scale-95">
                                Save Changes
                            </button>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-lg font-bold">Security & Privacy</h3>
                        <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-2xl overflow-hidden">
                            {[
                                { name: 'Two-factor Authentication', icon: Shield, status: 'Enabled', color: 'text-emerald-500' },
                                { name: 'Login History', icon: Smartphone, status: 'View history', color: 'text-zinc-500' },
                                { name: 'API Access Tokens', icon: Lock, status: '3 active', color: 'text-blue-500' },
                            ].map((item) => (
                                <div key={item.name} className="flex items-center justify-between p-4 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 transition-colors">
                                            <item.icon className="w-4 h-4 text-zinc-400" />
                                        </div>
                                        <span className="text-sm font-medium">{item.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={cn("text-xs font-bold", item.color)}>{item.status}</span>
                                        <ChevronRight className="w-4 h-4 text-zinc-600" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
