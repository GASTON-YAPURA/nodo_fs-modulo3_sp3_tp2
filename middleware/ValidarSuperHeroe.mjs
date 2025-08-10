import { validationResult } from "express-validator";

export const handlevalidatorsErrors = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({
            estado: 'error',
            mensaje: 'validación fallida',
            errores: errors.array().map(error => ({
                campo: error.path,
                mensaje: error.msg,
            }))
        })
    }
    next();
};