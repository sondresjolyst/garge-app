import axiosInstance from '@/services/axiosInstance';
import publicClient from '@/services/publicClient';
import { UserDTO } from '@/dto/UserDTO';
import { getSession } from 'next-auth/react';
import { formatApiError } from '@/lib/errorMessages';
import { createUserService, request, type SignUpRequest } from '@sjolystinnovation/app-kit/api';
import { SIGN_UP_STATUS_TEXT } from '@/lib/signUpMessages';

export interface DataRetention {
    optOut: boolean;
    optedOutAt: string | null;
}

// Password reset on AppKit.Auth's anonymous endpoints. A refusal keeps the API's field errors and code.
const { requestPasswordReset, resetPassword } = createUserService(axiosInstance, publicClient);

type Message = { message: string };

// Sign-up on AppKit.Auth. Register is anonymous. Verify and resend act for the signed-in user.
// A refusal keeps the API's field errors, codes and limits, and a failure without them has garge's text.
const register = (data: SignUpRequest) =>
    request(() => publicClient.post<Message>('/auth/register', data), 'Could not create the account. Try again.', SIGN_UP_STATUS_TEXT);

const verifyEmail = (data: { code: string }) =>
    request(() => axiosInstance.post<Message>('/auth/verify-email', data), 'Could not verify your email. Try again.', SIGN_UP_STATUS_TEXT);

const resendVerification = () =>
    request(() => axiosInstance.post<Message>('/auth/resend-verification'), 'Could not send a new code. Try again.', SIGN_UP_STATUS_TEXT);

const UserService = {
    async getUserProfile(): Promise<UserDTO> {
        const session = await getSession();
        if (!session?.accessToken) {
            throw new Error('No access token found');
        }

        const sub = session.user?.id;
        if (!sub) {
            throw new Error('No user ID in session');
        }

        try {
            const response = await axiosInstance.get<UserDTO>(`/users/${sub}/profile`);
            return { ...response.data, id: sub };
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to fetch user profile'));
        }
    },

    register,

    verifyEmail,

    resendVerification,

    requestPasswordReset,

    resetPassword,

    async updatePreferences(userId: string, data: {
        priceZone: string;
        pushNotificationsEnabled?: boolean;
        emailNotificationsEnabled?: boolean;
        offlineAlertThresholdHours?: number;
    }): Promise<UserDTO> {
        try {
            const response = await axiosInstance.put<UserDTO>(`/users/${userId}/preferences`, data);
            return response.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to update preferences'));
        }
    },

    async deleteAccount(userId: string): Promise<void> {
        try {
            await axiosInstance.delete(`/users/${userId}/account`);
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to delete account'));
        }
    },

    async updateProfile(userId: string, data: {
        firstName: string;
        lastName: string;
        phoneNumber?: string;
    }): Promise<void> {
        try {
            await axiosInstance.put(`/users/${userId}/profile`, data);
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to update profile'));
        }
    },

    async exportData(userId: string): Promise<unknown> {
        try {
            const response = await axiosInstance.get(`/users/${userId}/export`);
            return response.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to export data'));
        }
    },

    async getDataRetention(userId: string): Promise<DataRetention> {
        try {
            const response = await axiosInstance.get<DataRetention>(`/users/${userId}/data-retention`);
            return response.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to load retention preference'));
        }
    },

    async updateDataRetention(userId: string, optOut: boolean): Promise<DataRetention> {
        try {
            const response = await axiosInstance.put<DataRetention>(`/users/${userId}/data-retention`, { optOut });
            return response.data;
        } catch (error: unknown) {
            throw new Error(formatApiError(error, 'Failed to update retention preference'));
        }
    },
};

export default UserService;
