const Joi = require("joi");

const createProductSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    category: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    price: Joi.number()
        .positive()
        .precision(2)
        .required(),

    sold: Joi.number()
        .integer()
        .min(0)
        .default(0)
})
    .unknown(false);

const updateProductSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100),

    category: Joi.string()
        .trim()
        .min(2)
        .max(50),

    price: Joi.number()
        .positive()
        .precision(2),

    sold: Joi.number()
        .integer()
        .min(0)
})
    .min(1)
    .unknown(false);

module.exports = {
    createProductSchema,
    updateProductSchema
};