import { request } from '@sjolystinnovation/app-kit/api';
import axiosInstance from './axiosInstance';
import { REVALIDATE_TARGETS, revalidateTarget } from '@/lib/cacheTags';

/** The IDs of the marketing tools the site loads after the visitor accepts. Each is null while that tool is off. */
export interface MarketingConfig {
    metaPixelId: string | null;
    tikTokPixelId: string | null;
    googleAnalyticsId: string | null;
}

const MarketingService = {
    getSettings: () =>
        request(() => axiosInstance.get<MarketingConfig>('/admin/marketing'), 'Failed to load the marketing settings'),

    /** Replaces all three IDs. A null ID turns that tool off. Every page reads them through the layout. */
    updateSettings: async (settings: MarketingConfig) => {
        const saved = await request(() => axiosInstance.put<MarketingConfig>('/admin/marketing', settings), 'Failed to save the marketing settings');
        await revalidateTarget(REVALIDATE_TARGETS.marketing);
        return saved;
    },
};

export default MarketingService;
