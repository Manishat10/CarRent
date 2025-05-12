import { useState, useEffect, ReactNode, useCallback } from "react";
import { UseAlertReturn } from "../types/ui/alert";

export function useAlert(): UseAlertReturn {
    const [isVisible, setIsVisible] = useState(false);
    const [alertContent, setAlertContent] = useState<ReactNode>(null);
    const [onCloseCallback, setOnCloseCallback] = useState<(() => void) | undefined>(undefined);

    const showAlert = (jsx: ReactNode, onClose?: () => void) => {
        setAlertContent(jsx);
        setOnCloseCallback(() => onClose);
        setIsVisible(true);
    };

    const hideAlert = useCallback(() => {
        setIsVisible(false);
        if (onCloseCallback) onCloseCallback();
    }, [onCloseCallback]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const alertBox = document.querySelector(".alert-box") as HTMLElement;
            if (alertBox && !alertBox.contains(target)) {
                hideAlert();
            }
        };

        const handleESCKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                hideAlert();
            }
        };

        if (isVisible) {
            window.addEventListener("click", handleClickOutside);
            window.addEventListener("keydown", handleESCKey);
        } else {
            window.removeEventListener("click", handleClickOutside);
            window.removeEventListener("keydown", handleESCKey);
        }

        return () => {
            window.removeEventListener("click", handleClickOutside);
            window.removeEventListener("keydown", handleESCKey);
        };
    }, [hideAlert, isVisible]);

    const AlertComponent = () => {
        if (!isVisible) return null;

        return (
            <>
                <div className="fixed inset-0 z-[52] bg-black/30" onClick={hideAlert} />
                <div
                    className="fixed z-[80] bg-white rounded-[8px] p-[24px] shadow-md max-h-screen overflow-y-auto w-[400px] top-[325px] left-[520px] sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex flex-col gap-[16px] z-[80]">
                        {alertContent}
                    </div>
                </div>
            </>
        );
    };

    return { showAlert, hideAlert, AlertComponent };
}