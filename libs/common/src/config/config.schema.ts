import * as joi from 'joi';


export const configSchema = joi.object({
    MONGODB_URI: joi.string().required()
})