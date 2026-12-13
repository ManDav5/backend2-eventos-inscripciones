export function validateRegister(req, res, next){
    const {first_name, last_name, email, password} =req.body;
    if (!first_name||!last_name||!email||!password){
        return res.status(400).json({
            status: "error",
            message: "Faltan campos obilgatorios"
        });
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ status: "error", message: "El formato del email es inválido"});
    };
    if (password.length < 6){
        return res.status(400).json({ status: "error", message: "La contraseña debe tener al menos 6 caracteres" });
    };
    req.body.email = email.trim().toLowerCase();
    next();
}

export function validateLogin(req, res, next) {
    const {email, password} =req.body;
    if (!email||!password){
        return res.status(400).json({ status: "error", message: "faltan campos obligatorios"});
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ status: "error", message: "El formato del email es inválido"});
    };
    req.body.email = email.trim().toLowerCase();
    next();
};