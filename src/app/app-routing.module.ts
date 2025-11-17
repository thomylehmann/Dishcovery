import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' }, // Redirige a login por defecto
    { path: 'login', loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule) },
    { path: 'explorar', loadChildren: () => import('./pages/explorar/explorar.module').then(m => m.ExplorarPageModule) },
    { path: 'detalles/:id', loadChildren: () => import('./pages/detalles/detalles.module').then(m => m.DetallesPageModule) },
  ];
  
@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}



