import { Destinasi } from './entities/destinasi.entity';
import { DestinasiService } from './destinasi.service';
import { PrismaService } from '../prisma/prisma.service';
export declare class DestinasiResolver {
    private readonly destinasiService;
    private readonly prisma;
    constructor(destinasiService: DestinasiService, prisma: PrismaService);
    findOne(id: number): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(lokasi?: string): import("@prisma/client").Prisma.PrismaPromise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getUlasan(destinasi: Destinasi): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        createdAt: Date;
        destinasiId: number;
        rating: number;
        komentar: string;
    }[]>;
    getFasilitas(destinasi: Destinasi): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        destinasiId: number;
        namaFasilitas: string;
    }[]>;
}
