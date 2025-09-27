import {Schema, Prop, SchemaFactory} from '@nestjs/mongoose';
import { AbstractDocument } from '@app/common';

@Schema()
export class ResverationDocument extends AbstractDocument{
    @Prop()
    timestamp: Date;
    @Prop()
    startDate: Date;
    @Prop()
    endDate: Date;
    @Prop()
    userId: string;
    @Prop()
    placeId: string;
    @Prop()
    invoiceId: string
}


export const ResverationSchema = SchemaFactory.createForClass(ResverationDocument);