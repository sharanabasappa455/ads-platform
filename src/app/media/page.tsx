'use client';
import { 
    Image as ImageIcon, 
    Video, 
    Search, 
    Upload, 
    Grid, 
    List,
    MoreVertical,
    FileImage
} from 'lucide-react';
import { motion } from 'framer-motion';

const assets = [
    { id: '1', name: 'summer_hero_01.jpg', type: 'image', size: '2.4 MB', date: 'Apr 24, 2024' },
    { id: '2', name: 'product_demo_v2.mp4', type: 'video', size: '45.8 MB', date: 'Apr 22, 2024' },
    { id: '3', name: 'logo_white.png', type: 'image', size: '150 KB', date: 'Apr 20, 2024' },
    { id: '4', name: 'ad_banner_728x90.jpg', type: 'image', size: '1.1 MB', date: 'Apr 18, 2024' },
    { id: '5', name: 'social_story_clip.mp4', type: 'video', size: '12.2 MB', date: 'Apr 15, 2024' },
    { id: '6', name: 'lifestyle_shot.jpg', type: 'image', size: '3.7 MB', date: 'Apr 12, 2024' },
];

export default function MediaLibrary() {
    return (
        <div className="p-8 space-y-8">
            <header className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold">Media Library</h1>
                    <p className="text-zinc-400 text-sm">Manage your creative assets for campaigns.</p>
                </div>
                <button className="btn-primary">
                    <Upload className="w-4 h-4" />
                    Upload New
                </button>
            </header>

            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input 
                        type="text" 
                        placeholder="Search assets..." 
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600/50"
                    />
                </div>
                <div className="flex border border-zinc-800 rounded-xl overflow-hidden">
                    <button className="p-2.5 bg-zinc-800 text-white"><Grid className="w-4 h-4" /></button>
                    <button className="p-2.5 hover:bg-zinc-900 text-zinc-500"><List className="w-4 h-4" /></button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {assets.map((asset, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={asset.id}
                        className="group space-y-3"
                    >
                        <div className="aspect-square bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center relative overflow-hidden cursor-pointer hover:border-zinc-600 transition-all">
                            {asset.type === 'image' ? (
                                <ImageIcon className="w-8 h-8 text-zinc-700 group-hover:scale-110 transition-transform" />
                            ) : (
                                <Video className="w-8 h-8 text-zinc-700 group-hover:scale-110 transition-transform" />
                            )}
                            <div className="absolute top-2 right-2 p-1 bg-zinc-950/80 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                                <MoreVertical className="w-3 h-3" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-zinc-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-[10px] text-zinc-400">{asset.size}</p>
                            </div>
                        </div>
                        <div className="px-1">
                            <p className="text-sm font-medium truncate">{asset.name}</p>
                            <p className="text-xs text-zinc-500">{asset.date}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
