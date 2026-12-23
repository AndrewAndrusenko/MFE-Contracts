@mfe/contracts

Shared TypeScript interfaces, InjectionToken contracts, and typed event bus definitions for Native Federation microfrontends (MFE-Shell, remote-quotes, remote-admin).

Architectural Rules
• Pure TypeScript only: No Angular decorators (@Injectable, @Component). Compiled directly via tsc without ngc.
• Zero business logic: Contains only interfaces, types, and InjectionToken factory definitions.
• Peer dependencies: Relies on consuming host and remote applications for @angular/core and rxjs.

Build & Installation

1. Compile and pack inside MFE-Contracts:
npm run build
npm pack

2. Install the generated tarball in both MFE-Shell and all remotes (versions must stay aligned):
npm install ../MFE-Contracts/mfe-contracts-1.0.0.tgz