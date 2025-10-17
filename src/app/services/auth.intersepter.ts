import { HTTP_INTERCEPTORS, HttpEvent, HttpHandler, HttpInterceptor } from "@angular/common/http";
import { LoginService } from "./login.service";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";


@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private loginService: LoginService) {}
  intercept(req: import("@angular/common/http").HttpRequest<any>, next:HttpHandler):
  Observable<HttpEvent<any>> {
    let authReq = req;
   const token =  this.loginService.getToken();
   console.log("Inside Interceptor");
   if(token!=null){
    authReq = authReq.clone({setHeaders: {Authorization: `Bearer ${token}`}});
  }
   return next.handle(authReq);
}
}

export const authInterceptorProviders = [{
  provide: HTTP_INTERCEPTORS,
  useClass:AuthInterceptor,
  multi:true,
}];
