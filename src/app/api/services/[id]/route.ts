import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { ServicesData } from '@/types/service';

const dataFilePath = path.join(process.cwd(), 'data', 'services.json');

function readServices(): ServicesData {
    try {
        const data = fs.readFileSync(dataFilePath, 'utf-8');
        return JSON.parse(data);
    } catch {
        return { services: [] };
    }
}

function writeServices(data: ServicesData): void {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

// PUT update service
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();
    const data = readServices();

    const index = data.services.findIndex(s => s.id === id);
    if (index === -1) {
        return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    data.services[index] = {
        ...data.services[index],
        name: body.name ?? data.services[index].name,
        url: body.url ?? data.services[index].url,
        description: body.description ?? data.services[index].description,
        icon: body.icon ?? data.services[index].icon,
    };

    writeServices(data);
    return NextResponse.json(data.services[index]);
}

// DELETE service
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const data = readServices();

    const index = data.services.findIndex(s => s.id === id);
    if (index === -1) {
        return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    data.services.splice(index, 1);
    writeServices(data);

    return NextResponse.json({ message: 'Service deleted' });
}
