'use client';

import { useState } from 'react';
import { Service } from '@/types/service';
import ServiceForm from './ServiceForm';

interface ServiceListProps {
    services: Service[];
    onUpdate: (id: string, data: Partial<Service>) => void;
    onDelete: (id: string) => void;
}

export default function ServiceList({ services, onUpdate, onDelete }: ServiceListProps) {
    const [editingId, setEditingId] = useState<string | null>(null);

    return (
        <div className="space-y-4">
            {services.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <p className="text-lg">No services added yet</p>
                    <p className="text-sm mt-1">Add your first service using the form above</p>
                </div>
            ) : (
                services.map((service) => (
                    <div
                        key={service.id}
                        className="bg-gray-800/50 border border-gray-700 rounded-xl p-4"
                    >
                        {editingId === service.id ? (
                            <ServiceForm
                                service={service}
                                onSubmit={(data) => {
                                    onUpdate(service.id, data);
                                    setEditingId(null);
                                }}
                                onCancel={() => setEditingId(null)}
                            />
                        ) : (
                            <div className="flex items-center gap-4">
                                <span className="text-2xl">{service.icon}</span>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-white truncate">{service.name}</h3>
                                    <p className="text-sm text-gray-400 truncate">{service.url}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setEditingId(service.id)}
                                        className="px-4 py-2 bg-gray-700 text-white text-sm rounded-lg hover:bg-gray-600 transition-colors"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (confirm('Are you sure you want to delete this service?')) {
                                                onDelete(service.id);
                                            }
                                        }}
                                        className="px-4 py-2 bg-red-600/20 text-red-400 text-sm rounded-lg hover:bg-red-600/30 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
