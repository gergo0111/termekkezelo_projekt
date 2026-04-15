import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TermekService } from './termek.service';
import { CreateTermekDto } from './dto/create-termek.dto';
import { UpdateTermekDto } from './dto/update-termek.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('termek')
@Controller('termek')
export class TermekController {
  constructor(private readonly termekService: TermekService) {}

  @Post()
  @ApiOperation({ summary: 'Új termék létrehozása' })
  create(@Body() createTermekDto: CreateTermekDto) {
    return this.termekService.create(createTermekDto);
  }

  @Get()
  @ApiOperation({ summary: 'Összes termék lekérése' })
  findAll() {
    return this.termekService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Termék lekérése id alapján' })
  findOne(@Param('id') id: string) {
    return this.termekService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Termék frissítése' })
  update(@Param('id') id: string, @Body() updateTermekDto: UpdateTermekDto) {
    return this.termekService.update(+id, updateTermekDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Termék törlése' })
  remove(@Param('id') id: string) {
    return this.termekService.remove(+id);
  }
}
