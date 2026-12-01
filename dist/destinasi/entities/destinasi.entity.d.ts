import { Ulasan } from '../../ulasan/entities/ulasan.entity';
import { Fasilitas } from '../../fasilitas/entities/fasilitas.entity';
export declare class Destinasi {
    id: number;
    nama: string;
    deskripsi: string;
    lokasi: string;
    hargaTiket: number;
    createdAt: Date;
    ulasan?: Ulasan[];
    fasilitas?: Fasilitas[];
}
