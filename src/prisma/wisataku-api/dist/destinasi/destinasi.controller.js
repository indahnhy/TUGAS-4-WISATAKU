var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe, NotFoundException, } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, } from '@nestjs/swagger';
import { CreateDestinasiDto } from './dto/create_destinasi.dto';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto';
let DestinasiController = class DestinasiController {
    destinasi = [
        {
            id: 1,
            nama: 'Pantai Senggigi',
            alamat: 'Lombok Barat, Nusa Tenggara Barat',
            deskripsi: 'Pantai dengan pemandangan matahari terbenam',
        },
    ];
    findAll() {
        return this.destinasi;
    }
    create(createDestinasiDto) {
        const destinasiBaru = {
            id: this.destinasi.length
                ? Math.max(...this.destinasi.map((item) => item.id)) + 1
                : 1,
            ...createDestinasiDto,
        };
        this.destinasi.push(destinasiBaru);
        return destinasiBaru;
    }
    findOne(id) {
        const hasil = this.destinasi.find((item) => item.id === id);
        if (!hasil) {
            throw new NotFoundException('Destinasi tidak ditemukan');
        }
        return hasil;
    }
    update(id, updateDestinasiDto) {
        const index = this.destinasi.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException('Destinasi tidak ditemukan');
        }
        this.destinasi[index] = {
            ...this.destinasi[index],
            ...updateDestinasiDto,
        };
        return this.destinasi[index];
    }
    remove(id) {
        const index = this.destinasi.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException('Destinasi tidak ditemukan');
        }
        const destinasiDihapus = this.destinasi[index];
        this.destinasi.splice(index, 1);
        return {
            message: 'Destinasi berhasil dihapus',
            data: destinasiDihapus,
        };
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'Menampilkan semua destinasi wisata' }),
    ApiResponse({
        status: 200,
        description: 'Daftar destinasi berhasil ditampilkan',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DestinasiController.prototype, "findAll", null);
__decorate([
    Post(),
    ApiOperation({ summary: 'Menambahkan destinasi wisata' }),
    ApiResponse({
        status: 201,
        description: 'Destinasi berhasil ditambahkan',
    }),
    ApiResponse({
        status: 400,
        description: 'Data destinasi tidak valid',
    }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_a = typeof CreateDestinasiDto !== "undefined" && CreateDestinasiDto) === "function" ? _a : Object]),
    __metadata("design:returntype", void 0)
], DestinasiController.prototype, "create", null);
__decorate([
    Get(':id'),
    ApiOperation({ summary: 'Menampilkan destinasi berdasarkan ID' }),
    ApiParam({ name: 'id', description: 'ID destinasi', example: 1 }),
    ApiResponse({ status: 200, description: 'Destinasi ditemukan' }),
    ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' }),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DestinasiController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiOperation({ summary: 'Memperbarui destinasi wisata' }),
    ApiParam({ name: 'id', description: 'ID destinasi', example: 1 }),
    ApiResponse({ status: 200, description: 'Destinasi berhasil diperbarui' }),
    ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_b = typeof UpdateDestinasiDto !== "undefined" && UpdateDestinasiDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], DestinasiController.prototype, "update", null);
__decorate([
    Delete(':id'),
    ApiOperation({ summary: 'Menghapus destinasi wisata' }),
    ApiParam({ name: 'id', description: 'ID destinasi', example: 1 }),
    ApiResponse({ status: 200, description: 'Destinasi berhasil dihapus' }),
    ApiResponse({ status: 404, description: 'Destinasi tidak ditemukan' }),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DestinasiController.prototype, "remove", null);
DestinasiController = __decorate([
    ApiTags('destinasi'),
    Controller('destinasi')
], DestinasiController);
export { DestinasiController };
//# sourceMappingURL=destinasi.controller.js.map