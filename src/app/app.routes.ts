import { Routes } from '@angular/router';
import { ListSessions } from './components/list-sessions/list-sessions';
import { CreateSession } from './components/create-session/create-session';
import { ListSessionSites } from './components/list-session-sites/list-session-sites';
import { CreateSessionSite } from './components/create-session-site/create-session-site';
import { DeleteSessionSite } from './components/delete-session-site/delete-session-site';
import { NotFound } from './components/not-found/not-found';
import { DeleteSession } from './components/delete-session/delete-session';

export const routes: Routes = [
     {
        path: 'sessions',
        component: ListSessions
     },
     {
        path: 'sessions/new',
        component: CreateSession
     },
     {
        path: 'sessions/:code/delete',
        component: DeleteSession
     },
     {
        path: 'sessions/:code/sites',
        component: ListSessionSites
     },
     {
        path: 'sessions/:code/sites/new',
        component: CreateSessionSite
     },
     {
        path: 'sessions/:code/sites/:id/delete',
        component: DeleteSessionSite
     },
     {
        path: '',
        redirectTo: '/sessions',
        pathMatch: 'full'
     },
     {
        path: '**',
        component: NotFound
     }
];
