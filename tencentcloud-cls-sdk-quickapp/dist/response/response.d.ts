export declare class Response {
    private httpStatusCode;
    private mHeaders;
    private errorCode;
    private errorMessage;
    getHeader(key: string): any[];
    setHttpStatusCode(code: number): void;
    setErrorCode(code: string): void;
    setErrorMessage(errMessage: string): void;
    getHttpStatusCode(): number;
    getErrorCode(): string;
    getErrorMessage(): string;
    setAllHeaders(headers: {
        [key: string]: any;
    }): void;
    getAllHeaders(): {
        [key: string]: any;
    };
}
