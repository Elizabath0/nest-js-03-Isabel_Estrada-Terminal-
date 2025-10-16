import { NextFunction, Request, Response } from "express";

export function loggerGlobal(req: Request, res: Response, next: NextFunction) {
    const data = new Date();
    const fecha = `${data.getDate()} / ${data.getMonth() + 1} / ${data.getFullYear()}`;
    const hora = `${data.getHours()}:${data.getMinutes()}:${data.getSeconds()}`;
    
    console.log(`Estas usando el metodo ${req.method} y la ruta ${req.url} el dia ${fecha} hora: ${hora}`);
    next();
}

/*https://github.com/jatapsilver/nestjssenanoche */