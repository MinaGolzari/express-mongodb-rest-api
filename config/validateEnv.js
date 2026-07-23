const Joi = require('joi');

const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  PORT: Joi.number()
    .default(5000),

  MONGODB_URI: Joi.string()
    .uri()
    .required()
    .messages({
      'string.uri': 'MONGODB_URI must be a valid MongoDB connection string',
      'any.required': 'MONGODB_URI is required'
    }),

}).unknown(true); 

const validateEnv = () => {
  const { error, value } = envSchema.validate(process.env, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    console.error('❌ Environment validation failed:');
    error.details.forEach(detail => {
      console.error(`   - ${detail.message}`);
    });
    process.exit(1); 
  }

  console.log('✅ Environment variables validated successfully');
  return value;
};

module.exports = validateEnv;