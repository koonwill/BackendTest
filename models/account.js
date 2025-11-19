const Joi = require('joi');

const createAccountSchema = Joi.object({
    user_id: Joi.string().hex().length(24).required().messages({
        'any.required': 'User ID is required.',
        'string.length': 'User ID must be a valid 24-character hex string.'
    }),
    name: Joi.string().trim().required().messages({
        'any.required': 'Name is required.',
        'string.empty': 'Name cannot be empty.'
    }),
    balance: Joi.number().min(0).required().messages({
        'any.required': 'Initial balance is required.',
        'number.base': 'Initial balance must be a number.',
        'number.min': 'Initial balance must be zero or positive.'
    })
});

const deleteAccountSchema = Joi.object({
    user_id: Joi.string().hex().length(24).required().messages({
        'any.required': 'User ID is required.',
        'string.length': 'User ID must be a valid 24-character hex string.'
    }),
    name: Joi.string().trim().required().messages({
        'any.required': 'Name is required.',
        'string.empty': 'Name cannot be empty.'
    })
});

module.exports = { createAccountSchema, deleteAccountSchema };