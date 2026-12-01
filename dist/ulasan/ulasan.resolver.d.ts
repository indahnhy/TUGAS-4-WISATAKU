import { CreateUlasanInput } from './dto/create-ulasan.input';
import { PrismaService } from '../prisma/prisma.service';
export declare class UlasanResolver {
    private readonly prisma;
    constructor(prisma: PrismaService);
    tambahUlasan(input: CreateUlasanInput): Promise<{
        id: number;
        createdAt: Date;
        destinasiId: number;
        rating: number;
        komentar: string;
    }>;
    semuaUlasan(): Promise<{
        id: number;
        createdAt: Date;
        destinasiId: number;
        rating: number;
        komentar: string;
    }[]>;
}
