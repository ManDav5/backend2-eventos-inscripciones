import passport from "passport";

function handleCustomCallback(req, next) {
    return function (err, user, info) {
        if (err) return next(err);
        if(!user) {
            const message = info?.message || (typeof info === "string" ? info: "No autenticado");
            const authError = new Error = newError(message);
            authError.statusCode=401;
            return next(authError);
        }
        req.user = user;
        next();
    };
}

export function passportCall(strategy) {
    return function (req, res, next) {
        const authMiddleware = passport.authenticate(strategy, {session:false}, handleCustomCallback(req,next));
        authMiddleware(req, res, next);
    };
}