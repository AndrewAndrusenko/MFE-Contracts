const AcRoles = ['user','admin','none'] as const
export type TAcRole = (typeof AcRoles)[number]

export interface IJWTPayload {
  role:TAcRole,
  userId:string,
  _id:string
}