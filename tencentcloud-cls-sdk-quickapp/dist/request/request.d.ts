export declare class Request {
    private mParams;
    getParam(key: string): string;
    setParam(key: string, value: string): void;
    getAllParams(): Map<string, string>;
}
