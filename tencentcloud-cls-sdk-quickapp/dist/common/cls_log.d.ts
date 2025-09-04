export declare class Log {
    private time;
    private contents;
    constructor(time: number);
    setTime(time: number): void;
    getTime(): number;
    addContent(key: string, value: string): void;
}
export declare class LogGroup {
    private source;
    private contextflow;
    private filename;
    private logs;
    constructor(source: string, filename?: string, contextflow?: string);
    setSource(source: string): void;
    getSource(): string;
    setContextFlow(): void;
    getContextFlow(): string;
    setFilename(filename: string): void;
    getFilename(): string;
    setLogs(logs: Log[]): void;
    getLogs(): Log[];
    addLog(log: Log): void;
}
