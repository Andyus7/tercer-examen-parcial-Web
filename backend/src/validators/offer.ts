import { body } from "express-validator";

export const createOfferValidator = [
    body('name')
        .isString().withMessage('name must be a string').bail()
        .trim().notEmpty().withMessage('name is required').bail()
        .isLength({ max: 255 }).withMessage('name must have at most 255 characters'),
    body('discountPercentage')
        .custom((value) => typeof value === 'number').withMessage('discountPercentage must be a number').bail()
        .isInt({ min: 1, max: 100 }).withMessage('discountPercentage must be an integer between 1 and 100'),
];
