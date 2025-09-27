import { Injectable, Logger } from "@nestjs/common";
import { ResverationDocument } from "./models/resveration.schema";
import { AbstractRepository } from "@app/common";
import { InjectModel } from "@nestjs/mongoose";
import {Model} from 'mongoose';

@Injectable()
export class ResverationRepository extends AbstractRepository<ResverationDocument>{
    protected readonly logger = new Logger(ResverationRepository.name);
    constructor(
        @InjectModel(ResverationDocument.name) ResverationModel: Model<ResverationDocument>
    ){
        super(ResverationModel)
    }
}