# @mfe/contracts

Shared TypeScript interfaces, `InjectionToken` contracts, and typed event bus definitions for Native Federation microfrontends (`MFE-Shell`, `remote-quotes`, `remote-admin`).

## Architectural Rules

* **Pure TypeScript only:** No Angular decorators (`@Injectable`, `@Component`). Compiled directly via `tsc` without `ngc`.
* **Zero business logic:** Contains only interfaces, types, and `InjectionToken` factory definitions.
* **Peer dependencies:** Relies on consuming host and remote applications for `@angular/core` and `rxjs`.

## Repository Structure

```text
src/
├── index.ts                  # Single public entry point
├── auth/
│   ├── auth-session.token.ts # AUTH_SESSION token & AuthSession contract
│   └── user.models.ts        # IJWTPayload, SessionClearReason
└── events/
    ├── mfe-event-bus.ts      # MfeEventBus class & MFE_EVENT_BUS token
    └── mfe-events.types.ts   # IMfeEventMap, TMfeEvent, snackbar types
```

## Build & Installation

1. **Compile and pack** inside `MFE-Contracts`:

```bash
npm run build
npm pack
```

2. **Install the generated tarball** in both `MFE-Shell` and all remotes (versions must stay aligned):

```bash
npm install ../MFE-Contracts/mfe-contracts-1.0.0.tgz
```


## Native Federation Configuration

Register `@mfe/contracts` as a singleton in `federation.config.js` across the host and every remote so `InjectionToken` object references resolve identically at runtime:

```javascript
shared: {
  ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  '@mfe/contracts': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
}
```

## Usage

### Auth Session (`AUTH_SESSION`)

```typescript
import { inject } from '@angular/core';
import { AUTH_SESSION } from '@mfe/contracts';

const auth = inject(AUTH_SESSION);
const user = auth.userData();
```

### Event Bus (`MFE_EVENT_BUS`)

```typescript
import { inject } from '@angular/core';
import { MFE_EVENT_BUS } from '@mfe/contracts';

const bus = inject(MFE_EVENT_BUS);

// Publish an event
bus.emit({
  type: 'SHOW_SNACK',
  payload: {
    message: 'Stream disconnected',
    buttonName: 'Okay',
    panelClass: 'error-snackBar',
  },
});

// Subscribe to a typed payload
bus.on('SHOW_SNACK').subscribe((payload) => {
  console.log(payload.message);
});
```