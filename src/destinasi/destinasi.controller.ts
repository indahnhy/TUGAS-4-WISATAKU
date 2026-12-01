
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { CreateDestinasiDto } from './dto/create-destinasi.dto';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto';
import { DestinasiService } from './destinasi.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('destinasi')
@Controller('destinasi')
export class DestinasiController {
  constructor(
    private readonly destinasiService: DestinasiService,
  ) {}

  // =====================================================
  // GET SEMUA DESTINASI
  // =====================================================

  @Get()
  @ApiOperation({
    summary: 'Menampilkan semua destinasi wisata',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar destinasi berhasil ditampilkan',
  })
  findAll() {
    return this.destinasiService.findAll();
  }

  // =====================================================
  // GET DESTINASI BERDASARKAN ID
  // =====================================================

  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail destinasi berdasarkan ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Detail destinasi berhasil ditampilkan',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.destinasiService.findOne(id);
  }

  // =====================================================
  // GET ULASAN MILIK DESTINASI
  // =====================================================

  @Get(':id/ulasan')
  @ApiOperation({
    summary: 'Menampilkan ulasan milik destinasi tertentu',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar ulasan berhasil ditampilkan',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  findUlasan(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.destinasiService.findUlasan(id);
  }

  // =====================================================
  // GET FASILITAS MILIK DESTINASI
  // =====================================================

  @Get(':id/fasilitas')
  @ApiOperation({
    summary: 'Menampilkan fasilitas milik destinasi tertentu',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar fasilitas berhasil ditampilkan',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  findFasilitas(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.destinasiService.findFasilitas(id);
  }

  // =====================================================
  // POST TAMBAH DESTINASI - KHUSUS ADMIN
  // =====================================================

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Menambahkan destinasi wisata (admin)',
  })
  @ApiResponse({
    status: 201,
    description: 'Destinasi berhasil ditambahkan',
  })
  @ApiResponse({
    status: 400,
    description: 'Data destinasi tidak valid',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT tidak ada atau tidak valid',
  })
  @ApiResponse({
    status: 403,
    description: 'Akses ditolak, hanya admin',
  })
  create(
    @Body() createDestinasiDto: CreateDestinasiDto,
  ) {
    return this.destinasiService.create(createDestinasiDto);
  }

  // =====================================================
  // PATCH UPDATE DESTINASI - KHUSUS ADMIN
  // =====================================================

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Memperbarui data destinasi (admin)',
  })
  @ApiResponse({
    status: 200,
    description: 'Destinasi berhasil diperbarui',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT tidak ada atau tidak valid',
  })
  @ApiResponse({
    status: 403,
    description: 'Akses ditolak, hanya admin',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDestinasiDto: UpdateDestinasiDto,
  ) {
    return this.destinasiService.update(
      id,
      updateDestinasiDto,
    );
  }

  // =====================================================
  // DELETE DESTINASI - KHUSUS ADMIN
  // =====================================================

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Menghapus destinasi wisata (admin)',
  })
  @ApiResponse({
    status: 200,
    description: 'Destinasi berhasil dihapus',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT tidak ada atau tidak valid',
  })
  @ApiResponse({
    status: 403,
    description: 'Akses ditolak, hanya admin',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.destinasiService.remove(id);
  }
}
