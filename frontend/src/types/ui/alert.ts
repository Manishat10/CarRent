import { ReactNode } from "react";

export interface UseAlertReturn {
    showAlert: (jsx: ReactNode, onClose?: () => void) => void;
    hideAlert: () => void;
    AlertComponent: () => ReactNode;
}
