import axiosInstance from '@/services/axiosInstance';
import { formatApiError } from '@/lib/errorMessages';

export type SubscriptionStatus = 'Pending' | 'Active' | 'Stopped' | 'Expired';
export type SubscriptionProductType = 'Primary' | 'AddOn';

export interface Subscription {
    id: number;
    userId: string;
    productId: number;
    productName: string;
    productType: SubscriptionProductType;
    priceInOre: number;
    /** The unit price of a price increase the subscriber was told of, or null when none is coming. */
    upcomingPriceInOre: number | null;
    /** The first charge due date that pays `upcomingPriceInOre`. */
    upcomingPriceFrom: string | null;
    quantity: number;
    interval: string;
    vippsAgreementId: string;
    status: SubscriptionStatus;
    isTest: boolean;
    startDate: string | null;
    nextChargeDate: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface InitiateSubscriptionPayload {
    productId: number;
    phoneNumber: string;
    consentToWaiveWithdrawal: boolean;
    quantity?: number;
}

export interface InitiateSubscriptionResponse {
    subscriptionId: number;
    vippsConfirmationUrl: string;
    vippsAgreementId: string;
}

export interface AdminSubscription {
    id: number;
    userId: string;
    userEmail: string;
    userName: string;
    productName: string;
    productType: SubscriptionProductType;
    priceInOre: number;
    quantity: number;
    interval: string;
    status: SubscriptionStatus;
    isTest: boolean;
    startDate: string | null;
    nextChargeDate: string | null;
    invoiceCount: number;
    /** When an agreement stop started waiting for the admin, or null when none is waiting. */
    agreementStopRequestedAt?: string | null;
    /** Whether the subscription has a Vipps agreement. Clearing a stop without one needs the admin's confirmation. */
    hasVippsAgreement?: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface SubscriptionInvoice {
    id: number;
    issuedAt: string;
    amountInOre: number;
    /** How much of the charge has been paid back. */
    refundedInOre: number;
    vippsChargeId: string | null;
}

export interface ChargeRefund {
    id: number;
    amountInOre: number;
    refundedInOre: number;
    creditNoteId: number | null;
}

const SubscriptionService = {
    /** Refunds part or all of a captured charge. Without an amount, what is left of it. Admin only. */
    async refundCharge(invoiceId: number, amountInOre?: number): Promise<ChargeRefund> {
        try {
            return (await axiosInstance.post<ChargeRefund>(`/subscriptions/invoices/${invoiceId}/refund`, { amountInOre })).data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to refund the charge'));
        }
    },

    async getMySubscriptions(): Promise<Subscription[]> {
        try {
            const res = await axiosInstance.get<Subscription[]>('/subscriptions/my');
            return res.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to fetch subscriptions'));
        }
    },

    async getAllSubscriptions(): Promise<AdminSubscription[]> {
        try {
            const res = await axiosInstance.get<AdminSubscription[]>('/subscriptions/all');
            return res.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to fetch subscriptions'));
        }
    },

    /** Clears the agreement stop waiting on a subscription, once the agreement is stopped in the Vipps portal. */
    async clearAgreementStop(subscriptionId: number, confirmNoAgreementInVipps: boolean): Promise<void> {
        try {
            await axiosInstance.post(`/admin/subscriptions/${subscriptionId}/agreement-stop/clear`, { confirmNoAgreementInVipps });
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to clear the agreement stop'));
        }
    },

    async getSubscriptionInvoices(subscriptionId: number): Promise<SubscriptionInvoice[]> {
        try {
            const res = await axiosInstance.get<SubscriptionInvoice[]>(`/subscriptions/${subscriptionId}/invoices`);
            return res.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to fetch invoices'));
        }
    },

    async downloadSubscriptionInvoice(invoiceId: number): Promise<void> {
        try {
            const res = await axiosInstance.get(`/subscriptions/invoices/${invoiceId}/pdf`, { responseType: 'blob' });
            const url = URL.createObjectURL(res.data as Blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `invoice-${invoiceId.toString().padStart(4, '0')}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to download invoice'));
        }
    },

    async initiateSubscription(payload: InitiateSubscriptionPayload): Promise<InitiateSubscriptionResponse> {
        try {
            const res = await axiosInstance.post<InitiateSubscriptionResponse>('/subscriptions/initiate', payload);
            return res.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to initiate subscription'));
        }
    },

    async cancelSubscription(id: number): Promise<void> {
        try {
            await axiosInstance.post(`/subscriptions/cancel/${id}`);
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to cancel subscription'));
        }
    },

    async updateSubscriptionQuantity(id: number, quantity: number): Promise<{ subscription: Subscription; message: string }> {
        try {
            const res = await axiosInstance.patch<{ subscription: Subscription; message: string }>(
                `/subscriptions/${id}/quantity`,
                { quantity }
            );
            return res.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to update subscription quantity'));
        }
    },

    async getConfirmationUrl(id: number): Promise<string> {
        try {
            const res = await axiosInstance.get<{ vippsConfirmationUrl: string }>(`/subscriptions/${id}/confirmation-url`);
            return res.data.vippsConfirmationUrl;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to fetch confirmation URL'));
        }
    },
};

export default SubscriptionService;
