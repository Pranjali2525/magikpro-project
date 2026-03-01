export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  fromName: string;
  fromEmail: string;
}

export interface EmailSettings {
  emailConfig?: EmailConfig;
  emailTemplates?: {
    welcome?: string;
    orderConfirmation?: string;
    orderStatus?: string;
    orderCancelled?: string;
    passwordReset?: string;
    deliveryConfirmation?: string;
  };
}

export interface EmailSettingsResponse {
  status: 'success' | 'error';
  message?: string;
  data?: EmailSettings;
}