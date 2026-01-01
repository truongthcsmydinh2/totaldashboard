'use client';

import { useState } from 'react';
import { Service } from '@/types/service';

interface ServiceFormProps {
    service?: Service;
    onSubmit: (data: Partial<Service>) => void;
    onCancel?: () => void;
}

const EMOJI_OPTIONS = ['🌐', '📊', '💻', '🔧', '📱', '🎮', '📧', '💬', '📁', '🔒', '⚙️', '📈', '🎯', '🚀', '💡'];

export default function ServiceForm({ service, onSubmit, onCancel }: ServiceFormProps) {
    const [name, setName] = useState(service?.name || '');
    const [url, setUrl] = useState(service?.url || '');
    const [description, setDescription] = useState(service?.description || '');
    const [icon, setIcon] = useState(service?.icon || '🌐');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ name, url, description, icon });
        if (!service) {
            setName('');
            setUrl('');
            setDescription('');
            setIcon('🌐');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4">
                {/* Icon picker */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className="w-14 h-14 rounded-xl bg-gray-800/50 border border-gray-700 flex items-center justify-center text-2xl hover:border-purple-500/50 transition-colors"
                    >
                        {icon}
                    </button>
                    {showEmojiPicker && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setShowEmojiPicker(false)}
                            />
                            <div className="absolute top-16 left-0 z-50 bg-gray-800 border border-gray-700 rounded-xl p-3 grid grid-cols-5 gap-2 shadow-xl">
                                {EMOJI_OPTIONS.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => {
                                            setIcon(emoji);
                                            setShowEmojiPicker(false);
                                        }}
                                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-700 rounded-lg transition-colors text-lg"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Name input */}
                <div className="flex-1">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Service name"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                    />
                </div>
            </div>

            {/* URL input */}
            <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
            />

            {/* Description input */}
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
            />

            {/* Buttons */}
            <div className="flex gap-3">
                <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-xl hover:from-purple-500 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-purple-500/25"
                >
                    {service ? 'Update' : 'Add Service'}
                </button>
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-6 py-3 bg-gray-700 text-white font-medium rounded-xl hover:bg-gray-600 transition-colors"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}
