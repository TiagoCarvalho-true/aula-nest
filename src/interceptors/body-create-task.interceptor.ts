import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class BodyCreateTaksInterceptor implements NestInterceptor{
   intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
      const req = context.switchToHttp().getRequest();
      const {method, url, body}= req;
      console.log(`[BODY CREATE TASK] ${method} ${url} - Body:`, JSON.stringify(body));
      return next.handle(); 
   }
}