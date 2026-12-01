import { PrismaService } from '../prisma/prisma.service';
import { CreateDestinasiDto } from './dto/create-destinasi.dto';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto';
export declare class DestinasiService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findUlasan(id: number): Promise<{
        id: number;
        createdAt: Date;
        destinasiId: number;
        rating: number;
        komentar: string;
    }[]>;
    findFasilitas(id: number): Promise<{
        id: number;
        destinasiId: number;
        namaFasilitas: string;
    }[]>;
    create(data: CreateDestinasiDto): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, data: UpdateDestinasiDto): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
