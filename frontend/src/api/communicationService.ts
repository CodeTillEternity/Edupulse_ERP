import apiClient from './axiosClient';

export type CommunicationChannel = 'WHATSAPP' | 'SMS';
export type TriggerType = 'ABSENCE_ALERT' | 'FEE_DUE_NOTICE' | 'FEE_PAYMENT_RECEIPT' | 'EXAM_HALL_TICKET';
export type DeliveryStatus = 'DELIVERED' | 'SIMULATED' | 'FAILED';

export interface CommunicationLog {
  id: number;
  channel: CommunicationChannel;
  triggerType: TriggerType;
  recipientPhone: string;
  recipientName?: string;
  studentEnrollment?: string;
  studentName?: string;
  subject?: string;
  messageContent: string;
  deliveryStatus: DeliveryStatus;
  gatewayReferenceId?: string;
  directChatLink?: string;
  sentAt: string;
}

export interface AbsenceAlertRequest {
  timetableEntryId?: number;
  date: string;
  absentStudentIds: number[];
  courseName?: string;
  roomNumber?: string;
  timeSlot?: string;
  autoDispatch?: boolean;
}

export interface FeeNoticeRequest {
  invoiceNumber: string;
  studentEnrollment?: string;
  studentName?: string;
  title?: string;
  amount?: number;
  dueDate?: string;
  recipientPhone?: string;
  channel?: CommunicationChannel;
}

export interface HallTicketDispatchRequest {
  examId?: number;
  batchId?: number;
  examTitle?: string;
  examDate?: string;
  hallLocation?: string;
  channel?: CommunicationChannel;
}

export interface GatewayStatus {
  mode: 'LIVE_META_CLOUD' | 'INTERACTIVE_SIMULATOR';
  provider: string;
  whatsappStatus: string;
  smsStatus: string;
  phoneNumberId?: string;
  activeChannels: string[];
}

export const communicationService = {
  /**
   * Check gateway connectivity and dispatch mode (Meta WhatsApp Cloud API vs Interactive Simulator)
   */
  async getGatewayStatus(): Promise<GatewayStatus> {
    const response = await apiClient.get<GatewayStatus>('/api/v1/communication/status');
    return response.data;
  },

  /**
   * Retrieve recent WhatsApp & SMS outbox dispatch logs
   */
  async getOutboxLogs(limit: number = 50): Promise<CommunicationLog[]> {
    const response = await apiClient.get<CommunicationLog[]>('/api/v1/communication/outbox', {
      params: { limit }
    });
    return response.data;
  },

  /**
   * Dispatch immediate absence alerts to parents of students marked absent
   */
  async dispatchAbsenceAlerts(payload: AbsenceAlertRequest): Promise<CommunicationLog[]> {
    const response = await apiClient.post<CommunicationLog[]>('/api/v1/communication/triggers/absence', payload);
    return response.data;
  },

  /**
   * Dispatch payment link and reminder notice to student or parent
   */
  async dispatchFeeNotice(payload: FeeNoticeRequest): Promise<CommunicationLog> {
    const response = await apiClient.post<CommunicationLog>('/api/v1/communication/triggers/fee-notice', payload);
    return response.data;
  },

  /**
   * Dispatch verified payment receipt on fee clearance
   */
  async dispatchFeeReceipt(invoiceNumber: string): Promise<CommunicationLog> {
    const response = await apiClient.post<CommunicationLog>('/api/v1/communication/triggers/fee-receipt', null, {
      params: { invoiceNumber }
    });
    return response.data;
  },

  /**
   * 1-click bulk dispatch of generated exam hall tickets / admit cards
   */
  async dispatchHallTickets(payload: HallTicketDispatchRequest): Promise<CommunicationLog[]> {
    const response = await apiClient.post<CommunicationLog[]>('/api/v1/communication/triggers/hall-tickets', payload);
    return response.data;
  }
};

export default communicationService;
