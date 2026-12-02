import { HttpClient } from "@angular/common/http";
import { CreateEligibilitySession, EligibilitySession } from "../models/eligibility-session";
import { PaginatedResponse } from "../models/paginated-response";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment";
import { CreateEligibilitySite, EligibilitySite } from "../models/eligibility-site";
import { inject, Service } from "@angular/core";

@Service()
export class EligibilitySessionService {
    private http = inject(HttpClient);

    listSessions(): Observable<PaginatedResponse<EligibilitySession>> {
        return this.http.get<PaginatedResponse<EligibilitySession>>(`${environment.backendBaseUrl}/sessions`);
    }

    getSession(sessionCode: string): Observable<EligibilitySession> {
        return this.http.get<EligibilitySession>(`${environment.backendBaseUrl}/sessions/${sessionCode}`);
    }

    createSession(session: CreateEligibilitySession): Observable<EligibilitySession> {
        return this.http.post<EligibilitySession>(`${environment.backendBaseUrl}/sessions`, session);
    }

    deleteSession(sessionCode: string): Observable<void> {
        return this.http.delete<void>(`${environment.backendBaseUrl}/sessions/${sessionCode}`);
    }

    listSessionSites(sessionCode: string): Observable<PaginatedResponse<EligibilitySite>> {
        return this.http.get<PaginatedResponse<EligibilitySite>>(`${environment.backendBaseUrl}/sessions/${sessionCode}/sites`);
    }

    createSessionSite(sessionCode: string, site: CreateEligibilitySite): Observable<EligibilitySite> {
        return this.http.post<EligibilitySite>(`${environment.backendBaseUrl}/sessions/${sessionCode}/sites`, site);
    }
}