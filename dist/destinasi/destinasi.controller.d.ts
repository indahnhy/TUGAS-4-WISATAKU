import { CreateDestinasiDto } from './dto/create-destinasi.dto';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto';
import { DestinasiService } from './destinasi.service';
export declare class DestinasiController {
    private readonly destinasiService;
    constructor(destinasiService: DestinasiService);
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
    create(createDestinasiDto: CreateDestinasiDto): Promise<{
        nama: string;
        deskripsi: string;
        lokasi: string;
        hargaTiket: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, updateDestinasiDto: UpdateDestinasiDto): Promise<{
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
