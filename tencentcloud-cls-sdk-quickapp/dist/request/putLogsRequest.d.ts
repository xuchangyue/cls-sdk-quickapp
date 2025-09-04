import { LogGroup } from "../common/cls_log";
import { Request } from "./request";
export declare class PutLogsRequest extends Request {
    private topic;
    private source;
    private logItems;
    constructor(topic: string, logItems: LogGroup);
    getFilename(): string;
    setFilename(filename: string): void;
    getTopic(): string;
    setTopic(topic: string): void;
    getSource(): string;
    setSource(source: string): void;
    getLogItems(): LogGroup;
    setlogItems(logItems: LogGroup): void;
    encodeLogItems(): string;
}
