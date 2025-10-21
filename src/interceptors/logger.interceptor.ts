import { ExecutionContext, NestInterceptor, CallHandler, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import {tap} from "rxjs/operators"

@Injectable()
export class LoggerInterceptor implements NestInterceptor{
 intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    const req = context.switchToHttp().getRequest();
    const method =req.method;
    const url=req.url;
    const now =Date.now();
    console.log(`[REQUEST] ${method} ${url} - ${now}`);

     return next.handle().pipe(
       tap(()=>{
    console.log(`[REQUEST] ${method} ${url} - ${Date.now()-now}ms`)
        }
       )
     );
 }
}