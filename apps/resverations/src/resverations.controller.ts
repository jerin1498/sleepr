import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ResverationsService } from './resverations.service';
import { CreateResverationDto } from './dto/create-resveration.dto';
import { UpdateResverationDto } from './dto/update-resveration.dto';

@Controller('resverations')
export class ResverationsController {
  constructor(private readonly resverationsService: ResverationsService) {}

  @Post()
  create(@Body() createResverationDto: CreateResverationDto) {
    return this.resverationsService.create(createResverationDto);
  }

  @Get()
  findAll() {
    return this.resverationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.resverationsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateResverationDto: UpdateResverationDto) {
    return this.resverationsService.update(id, updateResverationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.resverationsService.remove(id);
  }
}
