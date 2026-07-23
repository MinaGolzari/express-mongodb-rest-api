const Joi = require("joi");

const createProductSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.base': 'Product name must be a string',
      'string.empty': 'Product name cannot be empty',
      'string.min': 'Product name must be at least 2 characters long',
      'string.max': 'Product name cannot exceed 100 characters',
      'any.required': 'Product name is required'
    }),

  category: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.base': 'Category must be a string',
      'string.empty': 'Category cannot be empty',
      'string.min': 'Category must be at least 2 characters long',
      'string.max': 'Category cannot exceed 50 characters',
      'any.required': 'Category is required'
    }),

  price: Joi.number()
    .positive()
    .precision(2)
    .required()
    .messages({
      'number.base': 'Price must be a number',
      'number.positive': 'Price must be a positive number',
      'number.precision': 'Price can have at most 2 decimal places',
      'any.required': 'Price is required'
    }),

  sold: Joi.number()
    .integer()
    .min(0)
    .default(0)
    .messages({
      'number.base': 'Sold count must be a number',
      'number.min': 'Sold count cannot be negative'
    }),

  stock: Joi.number()
    .integer()
    .min(0)
    .default(10)
    .messages({
      'number.base': 'Stock must be a number',
      'number.min': 'Stock cannot be negative'
    }),

  tags: Joi.array()
    .items(Joi.string())
    .default([])
    .messages({
      'array.base': 'Tags must be an array of strings'
    })
}).unknown(false);

const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  category: Joi.string().trim().min(2).max(50),
  price: Joi.number().positive().precision(2),
  sold: Joi.number().integer().min(0),
  stock: Joi.number().integer().min(0),
  tags: Joi.array().items(Joi.string())
}).min(1) 
  .unknown(false)
  .messages({
    'object.min': 'At least one field must be provided for update'
  });

module.exports = {
  createProductSchema,
  updateProductSchema
};