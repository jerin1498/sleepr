import { Injectable } from '@nestjs/common';
import { CreateResverationDto } from './dto/create-resveration.dto';
import { UpdateResverationDto } from './dto/update-resveration.dto';
import { ResverationRepository } from './resverations.repository';

@Injectable()
export class ResverationsService {
  constructor(private readonly resverationRepository: ResverationRepository){}
  create(createResverationDto: CreateResverationDto) {
    return this.resverationRepository.create({
      ...createResverationDto,
      timestamp: new Date(),
      userId: '123'
    });
  }

  async findAll() {
    return this.resverationRepository.find({});
  }

  async findOne(_id: string) {
    return this.resverationRepository.findOne({ _id });
  }

  async update(_id: string, updateReservationDto: UpdateResverationDto) {
    return this.resverationRepository.findOneAndUpdate(
      { _id },
      { $set: updateReservationDto },
    );
  }

  async remove(_id: string) {
    return this.resverationRepository.findOneAndDelete({ _id });
  }
}
