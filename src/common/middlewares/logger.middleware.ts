import {Injectable, NestMiddleware} from '@nestjs/common'
import {Request, Response, NextFunction} from 'express'

@Injectable()
export class LoggerMiddleware implements NestMiddleware{
    use(req: Request, res: Response, next: NextFunction) {
        const authorization = req.headers.authorization;
        
        console.log(`[MIDDLEWARE] ${req.method} ${req.url}  passado pelo middleware`);
      
        next();
    }
}
