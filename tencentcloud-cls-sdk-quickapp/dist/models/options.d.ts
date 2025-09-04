export interface AsyncClientOptions {
    endpoint: string;
    retry_times: number;
}
export interface WebTrackerOptions {
    host: string;
    topicId: string;
    time?: number;
    count?: number;
    source?: string;
    onPutlogsError?: (res: any) => void;
    maxMemoryItems?: number;
    persistInterval?: number;
    sendTimeout?: number;
    maxSendItems?: number;
    retryBaseTimeout?: number;
}
