export interface AutomationRuleDto {
    id: number;
    targetType: string;
    targetId: number;
    sensorType: string;
    sensorId: number;
    condition: string;
    threshold: number;
    action: string;
    isEnabled: boolean;
    lastTriggeredAt: string | null;
    electricityPriceCondition?: string;
    electricityPriceThreshold?: number;
    electricityPriceArea?: string;
    electricityPriceOperator?: string;
    timerDurationHours?: number;
    timerActivatedAt?: string | null;
    /** False while the rule cannot act, for example because a sensor it uses is turned off. Absent from older API builds, where it counts as true. */
    runnable?: boolean;
}