import { createContext, useContext, useMemo, useRef } from 'react';
import { Toast } from 'primereact/toast';

const ToastContext = createContext(undefined);

export const ToastProvider = ({ children }) => {
  const toast = useRef(null);

  const value = useMemo(
    () => ({
      showToast: (message) => toast.current?.show(message),
    }),
    [],
  );

  return (
    <ToastContext.Provider value={value}>
      <Toast ref={toast} position="top-right" />
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used inside ToastProvider');
  }

  return context;
};
