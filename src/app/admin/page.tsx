'use client';

import { useEffect, useState } from 'react';
import { Service } from '@/types/service';
import ServiceForm from '@/components/ServiceForm';
import ServiceList from '@/components/ServiceList';

export default function AdminPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const res = await fetch('/api/services');
            const data = await res.json();
            setServices(data);
        } catch (error) {
            console.error('Failed to fetch services:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (data: Partial<Service>) => {
        try {
            const res = await fetch('/api/services', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const newService = await res.json();
            setServices([...services, newService]);
        } catch (error) {
            console.error('Failed to add service:', error);
        }
    };

    const handleUpdate = async (id: string, data: Partial<Service>) => {
        try {
            const res = await fetch(`/api/services/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const updatedService = await res.json();
            setServices(services.map(s => s.id === id ? updatedService : s));
        } catch (error) {
            console.error('Failed to update service:', error);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await fetch(`/api/services/${id}`, { method: 'DELETE' });
            setServices(services.filter(s => s.id !== id));
        } catch (error) {
            console.error('Failed to delete service:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
            {/* Animated background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-blue-500/10 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            {/* Content */}
            <div className="relative z-10">
                {/* Header */}
                <header className="border-b border-gray-800/50 backdrop-blur-sm">
                    <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                Admin Panel
                            </h1>
                            <p className="text-gray-500 mt-1">Manage your services</p>
                        </div>
                        <a
                            href="/"
                            className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-300 hover:text-white hover:border-purple-500/50 transition-all duration-300"
                        >
                            View Dashboard
                        </a>
                    </div>
                </header>

                {/* Main content */}
                <main className="max-w-4xl mx-auto px-6 py-12">
                    {/* Add new service */}
                    <section className="mb-12">
                        <h2 className="text-xl font-semibold text-white mb-4">Add New Service</h2>
                        <div className="bg-gray-800/30 border border-gray-700/50 rounded-2xl p-6">
                            <ServiceForm onSubmit={handleAdd} />
                        </div>
                    </section>

                    {/* Services list */}
                    <section>
                        <h2 className="text-xl font-semibold text-white mb-4">
                            Your Services ({services.length})
                        </h2>
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                            </div>
                        ) : (
                            <ServiceList
                                services={services}
                                onUpdate={handleUpdate}
                                onDelete={handleDelete}
                            />
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
}
