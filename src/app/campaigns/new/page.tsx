'use client';
import { useState } from 'react';
import { 
    Wand2, 
    ArrowRight, 
    Check, 
    Upload, 
    Sparkles,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import axios from 'axios';

const PLATFORMS = [
    { id: 'meta', name: 'Meta', icon: 'M' },
    { id: 'google', name: 'Google Ads', icon: 'G' },
    { id: 'tiktok', name: 'TikTok', icon: 'T' },
    { id: 'linkedin', name: 'LinkedIn', icon: 'L' },
    { id: 'youtube', name: 'YouTube', icon: 'Y' },
];

export default function CreateCampaign() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [generatingAI, setGeneratingAI] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        budget: '',
        platforms: [] as string[],
        adCopy: '',
    });

    const togglePlatform = (id: string) => {
        setFormData(prev => ({
            ...prev,
            platforms: prev.platforms.includes(id) 
                ? prev.platforms.filter(p => p !== id)
                : [...prev.platforms, id]
        }));
    };

    const generateAI = async () => {
        setGeneratingAI(true);
        try {
            // Mock API call to our backend
            const res = await axios.post('https://ads-api.sk07112004.workers.dev/api/ai/generate-copy', {
                prompt: formData.title || 'a general advertisement',
                tone: 'persuasive'
            });
            setFormData(prev => ({ ...prev, adCopy: res.data.copy }));
        } catch (e) {
            setFormData(prev => ({ ...prev, adCopy: "Boost your brand with our innovative solutions! Reach thousands of customers today. #AdVantage" }));
        }
        setGeneratingAI(false);
    };

    const handlePublish = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 2000));
        alert('Campaign published to ' + formData.platforms.join(', '));
        setLoading(false);
    };

    return (
        <div className="max-w-4xl mx-auto p-8 py-12 space-y-12">
            <header className="space-y-2">
                <div className="flex items-center gap-2 text-blue-500 text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    <span>AI-Powered Creation</span>
                </div>
                <h1 className="text-4xl font-bold">Create Campaign</h1>
                <div className="flex gap-4">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                            <div className={cn(
                                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                                step >= s ? "bg-blue-600 text-white" : "bg-zinc-800 text-zinc-500"
                            )}>{s}</div>
                            <div className={cn("h-1 w-12 rounded-full", step > s ? "bg-blue-600" : "bg-zinc-800")} />
                        </div>
                    ))}
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-8">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                            <div className="space-y-4">
                                <h2 className="text-xl font-semibold">Basics</h2>
                                <div className="space-y-2">
                                    <label className="text-sm text-zinc-400">Campaign Title</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Summer Sale 2024"
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600/50"
                                        value={formData.title}
                                        onChange={e => setFormData({...formData, title: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-zinc-400">Daily Budget ($)</label>
                                    <input 
                                        type="number" 
                                        placeholder="50.00"
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600/50"
                                        value={formData.budget}
                                        onChange={e => setFormData({...formData, budget: e.target.value})}
                                    />
                                </div>
                            </div>
                            <button 
                                onClick={() => setStep(2)}
                                className="btn-primary w-full py-4 text-lg font-semibold"
                            >
                                Continue to Platforms <ArrowRight className="w-5 h-5" />
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                            <div className="space-y-4">
                                <h2 className="text-xl font-semibold">Select Platforms</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {PLATFORMS.map((p) => (
                                        <button
                                            key={p.id}
                                            onClick={() => togglePlatform(p.id)}
                                            className={cn(
                                                "p-4 rounded-xl border transition-all flex items-center justify-between",
                                                formData.platforms.includes(p.id) 
                                                    ? "bg-blue-600/10 border-blue-600 text-blue-500" 
                                                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold">{p.icon}</div>
                                                <span className="font-medium">{p.name}</span>
                                            </div>
                                            {formData.platforms.includes(p.id) && <Check className="w-5 h-5" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-zinc-800 rounded-xl font-medium">Back</button>
                                <button onClick={() => setStep(3)} className="btn-primary flex-[2] py-4 font-semibold">Creative & Content</button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-xl font-semibold">Ad Creative</h2>
                                    <button 
                                        disabled={generatingAI}
                                        onClick={generateAI}
                                        className="text-xs flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all"
                                    >
                                        {generatingAI ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                        AI Generate Copy
                                    </button>
                                </div>
                                <textarea 
                                    className="w-full h-40 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/50 resize-none"
                                    placeholder="Enter your ad copy or use AI..."
                                    value={formData.adCopy}
                                    onChange={e => setFormData({...formData, adCopy: e.target.value})}
                                />
                                
                                <div className="border-2 border-dashed border-zinc-800 rounded-2xl p-12 text-center space-y-4 hover:border-blue-600/50 transition-all cursor-pointer group">
                                    <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                                        <Upload className="w-6 h-6 text-zinc-500" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Upload Media</p>
                                        <p className="text-sm text-zinc-500">Drag and drop images or videos</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={() => setStep(2)} className="flex-1 py-4 border border-zinc-800 rounded-xl font-medium">Back</button>
                                <button 
                                    disabled={loading}
                                    onClick={handlePublish} 
                                    className="btn-primary flex-[2] py-4 font-bold text-lg shadow-lg shadow-blue-600/20"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Launch Campaign'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>

                <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6 sticky top-8">
                        <h3 className="font-semibold text-zinc-400 uppercase text-xs tracking-wider">Preview</h3>
                        
                        <div className="rounded-xl bg-white text-black overflow-hidden shadow-2xl">
                            <div className="p-3 flex items-center gap-2 border-b">
                                <div className="w-6 h-6 bg-zinc-200 rounded-full" />
                                <span className="text-xs font-bold">Your Brand</span>
                            </div>
                            <div className="aspect-video bg-zinc-100 flex items-center justify-center">
                                <ImageIcon className="w-8 h-8 text-zinc-300" />
                            </div>
                            <div className="p-4 space-y-2">
                                <p className="text-sm line-clamp-3">
                                    {formData.adCopy || "Your ad copy will appear here..."}
                                </p>
                                <div className="pt-2">
                                    <button className="w-full py-2 bg-blue-600 text-white text-sm font-bold rounded">Shop Now</button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-zinc-800">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Budget</span>
                                <span className="font-bold">${formData.budget || '0.00'} / day</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Reach Est.</span>
                                <span className="text-emerald-500 font-bold">12k - 45k</span>
                            </div>
                            <div className="flex flex-wrap gap-1 pt-2">
                                {formData.platforms.map(p => (
                                    <span key={p} className="px-2 py-0.5 bg-zinc-800 rounded text-[10px] font-bold text-zinc-300">{p}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Image as ImageIcon } from 'lucide-react';
