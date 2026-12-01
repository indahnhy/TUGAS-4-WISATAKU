"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DestinasiModule = void 0;
const common_1 = require("@nestjs/common");
const destinasi_controller_1 = require("./destinasi.controller");
const destinasi_service_1 = require("./destinasi.service");
const destinasi_resolver_1 = require("./destinasi.resolver");
let DestinasiModule = class DestinasiModule {
};
exports.DestinasiModule = DestinasiModule;
exports.DestinasiModule = DestinasiModule = __decorate([
    (0, common_1.Module)({
        controllers: [destinasi_controller_1.DestinasiController],
        providers: [destinasi_service_1.DestinasiService, destinasi_resolver_1.DestinasiResolver],
    })
], DestinasiModule);
//# sourceMappingURL=destinasi.module.js.map