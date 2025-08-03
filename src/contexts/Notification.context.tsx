/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useRef } from 'react';
import { Toast } from 'primereact/toast';

export enum NotificationType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warn',
  INFO = 'info',
  SECONDARY = 'secondary',
  CONTRAST = 'contrast',
}

export const NotificationTypeGenericMessages = {
  [NotificationType.SUCCESS]: 'Başarılı',
  [NotificationType.ERROR]: 'Hata',
  [NotificationType.WARNING]: 'Uyarı',
  [NotificationType.INFO]: 'Bilgi',
  [NotificationType.SECONDARY]: 'İkincil',
  [NotificationType.CONTRAST]: 'Kontrast',
};

export const NotificationTypeGenericDescriptions = {
  [NotificationType.SUCCESS]: 'İşlem başarıyla tamamlandı.',
  [NotificationType.ERROR]:
    'İsteğiniz işlenirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.',
  [NotificationType.WARNING]: 'Dikkat edilmesi gereken bir durum var.',
  [NotificationType.INFO]: 'Bilgilendirme mesajı.',
  [NotificationType.SECONDARY]: 'İkincil bilgi mesajı.',
  [NotificationType.CONTRAST]: 'Kontrast bilgi mesajı.',
};

type NotificationContextType = {
  notify: (
    type: NotificationType,
    message?: string,
    description?: string,
    options?: {
      life?: number;
      sticky?: boolean;
      position?:
        | 'top-left'
        | 'top-center'
        | 'top-right'
        | 'center'
        | 'bottom-left'
        | 'bottom-center'
        | 'bottom-right';
    },
  ) => void;
  clear: () => void;
  toastRef: React.RefObject<Toast>;
};

const NotificationContext = createContext<NotificationContextType>({
  notify: () => {},
  clear: () => {},
  toastRef: { current: null },
});

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const toastRef = useRef<Toast>(null);

  const notify = (
    type: NotificationType,
    message?: string,
    description?: string,
    options?: {
      life?: number;
      sticky?: boolean;
      position?:
        | 'top-left'
        | 'top-center'
        | 'top-right'
        | 'center'
        | 'bottom-left'
        | 'bottom-center'
        | 'bottom-right';
    },
  ) => {
    const descriptionText = description || NotificationTypeGenericDescriptions[type];
    const messageText = message || NotificationTypeGenericMessages[type];

    toastRef.current?.show({
      severity: type,
      summary: messageText,
      detail: descriptionText,
      life: options?.life || 3000,
      sticky: options?.sticky || false,
    });
  };

  const clear = () => {
    toastRef.current?.clear();
  };

  return (
    <NotificationContext.Provider value={{ notify, clear, toastRef }}>
      <Toast ref={toastRef} position='top-right' />
      {children}
    </NotificationContext.Provider>
  );
};
