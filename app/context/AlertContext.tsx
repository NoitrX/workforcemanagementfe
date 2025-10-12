import React, { createContext, useState, useRef, useContext } from "react";
import { Alert } from "@heroui/react";


interface AlertConfig {
  title: string;
  description: string;
  color: "success" | "danger" | "warning" | "primary"; 
  variant?: "faded" | "solid" | "bordered";
}

interface AlertContextType {
  showAlert: (config: AlertConfig & { duration?: number }) => void;
}


const AlertContext = createContext<AlertContextType | null>(null);

export const AlertContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [alertConfig, setAlertConfig] = useState<AlertConfig | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const showAlert = ({ duration = 4000, ...config }: AlertConfig & { duration?: number }) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setAlertConfig(config);


    timerRef.current = setTimeout(() => {
      hideAlert();
    }, duration);
  };

 
  const hideAlert = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setAlertConfig(null);
  };


  const value = { showAlert };

  return (
    <AlertContext.Provider value={value}>
      {children}

     
      {alertConfig && (
        <div className="fixed top-5 right-5 z-50 w-full max-w-sm">
          <Alert
            isVisible={!!alertConfig}
            onClose={hideAlert}
            title={alertConfig.title}
            description={alertConfig.description}
            color={alertConfig.color}
            variant={alertConfig.variant || "faded"}
          />
        </div>
      )}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within an AlertContextProvider");
  }
  return context;
};