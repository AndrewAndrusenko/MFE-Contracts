import { Injectable, InjectionToken } from "@angular/core";
import { filter, map, Observable, Subject } from "rxjs";
import { IMfeEventMap, TMfeEvent } from "./mfe-event-types";

class mfeEventBus {
  private readonly events$ = new Subject<TMfeEvent>();

  emit (event: TMfeEvent) {
    this.events$.next(event);
  }

  on<K extends keyof IMfeEventMap>(eventType: K): Observable<IMfeEventMap[K]> {
    return this.events$.asObservable().pipe(
      filter((e) => e.type === eventType),
      map((e) => e.payload as IMfeEventMap[K]),
    );
  }
}

export const MFE_EVENT_BUS = new InjectionToken<mfeEventBus>('MFE_EVENT_BUS',{
  providedIn:'root',
  factory: () => new mfeEventBus
})
