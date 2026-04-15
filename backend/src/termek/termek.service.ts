import { Injectable } from '@nestjs/common';
import { CreateTermekDto } from './dto/create-termek.dto';
import { UpdateTermekDto } from './dto/update-termek.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TermekService {

  constructor(private prisma: PrismaService) {}

  create(createTermekDto: CreateTermekDto) {
    return this.prisma.termek.create({
      data: {
        nev: createTermekDto.nev,
        ar: createTermekDto.ar,
        raktari_darabszam: createTermekDto.raktari_darabszam,
        szin: createTermekDto.szin,
        ertekeles: createTermekDto.ertekeles,
        kiadas_eve: createTermekDto.kiadas_eve,
        publikalt: createTermekDto.publikalt,
      },
    });
  }

  findAll() {
    return this.prisma.termek.findMany();
  }

  findOne(id: number) {
    return this.prisma.termek.findUnique({
      where: {
        id: id,
      },
    });
  }

  update(id: number, updateTermekDto: UpdateTermekDto) {
    // Build data object only with defined properties to avoid overwriting with undefined
    const data: any = {};
    for (const [key, value] of Object.entries(updateTermekDto as any)) {
      if (value !== undefined) data[key] = value;
    }
    return this.prisma.termek.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.termek.delete({
      where: {
        id: id,
      },
    });
  }
}
