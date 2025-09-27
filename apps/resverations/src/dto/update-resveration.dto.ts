import { PartialType } from '@nestjs/mapped-types';
import { CreateResverationDto } from './create-resveration.dto';

export class UpdateResverationDto extends PartialType(CreateResverationDto) {}
