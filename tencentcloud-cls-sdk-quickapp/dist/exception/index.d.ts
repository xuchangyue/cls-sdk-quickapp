export default class TencentCloudClsSDKException extends Error {
    requestId: string;
    httpCode?: number;
    code?: string;
    constructor(error: string, requestId?: string);
    getMessage(): string;
    getRequestId(): string;
    toString(): string;
    toLocaleString(): string;
}
