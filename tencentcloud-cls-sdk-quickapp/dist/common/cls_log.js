"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogGroup = exports.Log = void 0;
var Log = (function () {
    function Log(time) {
        this.contents = {};
        this.time = time;
    }
    Log.prototype.setTime = function (time) {
        this.time = time;
    };
    Log.prototype.getTime = function () {
        return this.time;
    };
    Log.prototype.addContent = function (key, value) {
        this.contents[key] = value;
    };
    return Log;
}());
exports.Log = Log;
var LogGroup = (function () {
    function LogGroup(source, filename, contextflow) {
        this.logs = [];
        this.source = source;
        if (filename != null && filename != undefined) {
            this.filename = "";
        }
        if (contextflow != null && contextflow != undefined) {
            this.contextflow = "";
        }
    }
    LogGroup.prototype.setSource = function (source) {
        this.source = source;
    };
    LogGroup.prototype.getSource = function () {
        return this.source;
    };
    LogGroup.prototype.setContextFlow = function () {
        this.contextflow = this.contextflow;
    };
    LogGroup.prototype.getContextFlow = function () {
        return this.contextflow;
    };
    LogGroup.prototype.setFilename = function (filename) {
        this.filename = filename;
    };
    LogGroup.prototype.getFilename = function () {
        return this.filename;
    };
    LogGroup.prototype.setLogs = function (logs) {
        this.logs = logs;
    };
    LogGroup.prototype.getLogs = function () {
        return this.logs;
    };
    LogGroup.prototype.addLog = function (log) {
        this.logs.push(log);
    };
    return LogGroup;
}());
exports.LogGroup = LogGroup;
