export function sessionErrorHandler(err,req,res,next){

   const statusCode = err.statusCode || (err.code === 11000 ? 409 : 500);
   res.status(statusCode).json({
    status: "error",
    message: err.message || "Error en la sesión"
})
};

export function notFoundHandler(req, res) {
    res.status(404).json({
        status: "error",
        message: "La ruta no fue encontrada"
    });
};

export function globalErrorHandler(err, req, res, next){
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status: "error",
        message: err.message || "Error interno del servidor"
    });
};