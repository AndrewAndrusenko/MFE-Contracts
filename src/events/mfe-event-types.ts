type MatSnackBarVerticalPosition = "top" | "bottom";
export type TPanelClass = "success-snackBar" | "error-snackBar";
export type TButtonName = "Okay" | "Ok" | "Back" | "Go to login" | "Delete";
export interface IMfeEventMap {
  SHOW_SNACK: {
    message: string;
    buttonName: TButtonName;
    panelClass: TPanelClass;
    verticalPosition?: MatSnackBarVerticalPosition;
    duration?: number;
  };
  STREAM_STATUS_CHANGED: { active: boolean };
}
export type TMfeEvent = {
  [K in keyof IMfeEventMap]: {type: K, payload: IMfeEventMap[K]}
} [keyof IMfeEventMap];