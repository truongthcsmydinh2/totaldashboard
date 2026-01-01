import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Service, ServicesData } from '@/types/service';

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

// GET all services
export async function GET() {
    const data = readServices();
    return NextResponse.json(data.services);
}

// POST new service
export async function POST(request: Request) {
    const body = await request.json();
    const data = readServices();

    const newService: Service = {
        id: Date.now().toString(),
        name: body.name,
        url: body.url,
        description: body.description || '',
        icon: body.icon || '🔗',
        createdAt: new Date().toISOString(),
    };

    data.services.push(newService);
    writeServices(data);

    return NextResponse.json(newService, { status: 201 });
}
