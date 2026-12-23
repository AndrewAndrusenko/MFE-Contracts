import { InjectionToken, Signal } from "@angular/core"
import { Observable } from "rxjs"
import { IJWTPayload } from ".."

export type SessionClearReason = 'expired' | 'revoked' | 'logout'

export interface AuthState {
  readonly userData: Signal<IJWTPayload | null>
  refreshToken(): Observable<boolean>
  clearSession(reason?: SessionClearReason):void
}

export const AUTH_SESSION = new InjectionToken<AuthState>('AUTH_SESSION')
