import { Log } from "./common/cls_log";
import { WebTrackerOptions } from "./models/options";
export declare class WebTracker {
    private time;
    private count;
    private url;
    private opt;
    private mem;
    private dataHasSend;
    constructor(opt: WebTrackerOptions);
    private platformSend;
    private batchInterval;
    private batchSend;
    send(log: Log): void;
    sendImmediate(log: Log): void;
    getOpts(): WebTrackerOptions;
}
