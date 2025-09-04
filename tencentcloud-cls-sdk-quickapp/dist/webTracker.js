"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebTracker = void 0;
var cls_log_1 = require("./common/cls_log");
var nativeFetch = require('@system.fetch');
var constants_1 = require("./common/constants");
var WebTracker = (function () {
    function WebTracker(opt) {
        this.dataHasSend = true;
        this.time = 10;
        this.count = 100;
        if (opt.time != null) {
            this.time = opt.time;
        }
        if (opt.count != null) {
            this.count = opt.count;
        }
        if (opt.host.startsWith("http://") || opt.host.startsWith("https://")) {
            this.url = opt.host + "/tracklog";
        }
        else {
            this.url = "https://" + opt.host + "/tracklog";
        }
        this.opt = opt;
        this.mem = {
            mdata: [],
            getLength: function () {
                return this.mdata.length;
            },
            add: function (data) {
                this.mdata.push(data);
            },
            clear: function (count) {
                this.mdata.splice(0, count);
            },
        };
        this.batchInterval();
    }
    WebTracker.prototype.platformSend = function (logs) {
        var source = "";
        if (this.opt.source != undefined) {
            source = this.opt.source;
        }
        var onError = this.opt.onPutlogsError;
        var logGroup = new cls_log_1.LogGroup(source);
        logGroup.setLogs(logs);
        nativeFetch.fetch({
            url: this.url + "?" + constants_1.TOPIC_ID + "=" + this.opt.topicId,
            method: 'POST',
            data: JSON.stringify(logGroup),
            success: function (res) {
                if (res.code != 200 && onError != undefined) {
                    onError(res);
                }
            },
            fail: function (data, code) {
                if (onError != undefined) {
                    onError({ data: data, code: code });
                }
            },
        });
    };
    WebTracker.prototype.batchInterval = function () {
        var i = this;
        (function startSendScheduler() {
            setTimeout(function () {
                i.batchSend();
                startSendScheduler();
            }, i.time * 1000);
        })();
    };
    WebTracker.prototype.batchSend = function () {
        if (this.dataHasSend && this.mem.mdata.length > 0) {
            var memoryData = this.mem.mdata;
            var dataToSend = memoryData.length >= this.count ? memoryData.slice(0, this.count) : memoryData.slice(0, memoryData.length);
            var dataCount_1 = dataToSend.length;
            this.dataHasSend = false;
            var source = "";
            if (this.opt.source != undefined) {
                source = this.opt.source;
            }
            var onError_1 = this.opt.onPutlogsError;
            var logGroup = new cls_log_1.LogGroup(source);
            logGroup.setLogs(dataToSend);
            var i_1 = this;
            nativeFetch.fetch({
                url: this.url + "?" + constants_1.TOPIC_ID + "=" + this.opt.topicId,
                method: 'POST',
                data: JSON.stringify(logGroup),
                success: function (res) {
                    i_1.dataHasSend = true;
                    if (res.code != 200 && onError_1 != undefined) {
                        onError_1(res);
                    }
                    if (res.code == 200 || res.code == 401 || res.code == 413 || res.code == 403 || res.code == 400) {
                        i_1.mem.clear(dataCount_1);
                    }
                },
                fail: function (data, code) {
                    i_1.dataHasSend = true;
                    if (onError_1 != undefined) {
                        onError_1({ data: data, code: code });
                    }
                },
            });
        }
    };
    WebTracker.prototype.send = function (log) {
        if (this.mem.getLength() >= 500) {
            this.mem.mdata.shift();
        }
        this.mem.add(log);
        if (this.mem.getLength() >= this.count) {
            this.batchSend();
        }
    };
    WebTracker.prototype.sendImmediate = function (log) {
        var logs = [];
        logs.push(log);
        this.platformSend(logs);
    };
    WebTracker.prototype.getOpts = function () {
        return this.opt;
    };
    return WebTracker;
}());
exports.WebTracker = WebTracker;
