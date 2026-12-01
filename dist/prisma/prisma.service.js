"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = void 0;
const common_1 = require("@nestjs/common");
const adapter_mariadb_1 = require("@prisma/adapter-mariadb");
const client_1 = require("@prisma/client");
let PrismaService = class PrismaService extends client_1.PrismaClient {
    constructor() {
        const host = process.env.DB_HOST || '127.0.0.1';
        const port = Number(process.env.DB_PORT || 3306);
        const user = process.env.DB_USER || 'root';
        const password = process.env.DB_PASSWORD ?? '';
        const database = process.env.DB_NAME || 'wisataku_db';
        if (!Number.isInteger(port) || port < 1 || port > 65535) {
            throw new Error('DB_PORT tidak valid.');
        }
        const adapter = new adapter_mariadb_1.PrismaMariaDb({
            host,
            port,
            user,
            password,
            database,
            connectionLimit: 5,
        });
        super({ adapter });
    }
    async onModuleInit() {
        await this.$connect();
        console.log('Koneksi database Wisataku berhasil.');
    }
    async onModuleDestroy() {
        await this.$disconnect();
    }
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], PrismaService);
//# sourceMappingURL=prisma.service.js.map