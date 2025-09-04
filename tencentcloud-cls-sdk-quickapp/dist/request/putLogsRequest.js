"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.PutLogsRequest = void 0;
var request_1 = require("./request");
var PutLogsRequest = (function (_super) {
    __extends(PutLogsRequest, _super);
    function PutLogsRequest(topic, logItems) {
        var _this = _super.call(this) || this;
        _this.topic = topic;
        _this.logItems = logItems;
        return _this;
    }
    PutLogsRequest.prototype.getFilename = function () {
        return this.logItems.getFilename();
    };
    PutLogsRequest.prototype.setFilename = function (filename) {
        this.logItems.setFilename(filename);
    };
    PutLogsRequest.prototype.getTopic = function () {
        return this.topic;
    };
    PutLogsRequest.prototype.setTopic = function (topic) {
        this.topic = topic;
    };
    PutLogsRequest.prototype.getSource = function () {
        return this.source;
    };
    PutLogsRequest.prototype.setSource = function (source) {
        this.source = source;
    };
    PutLogsRequest.prototype.getLogItems = function () {
        return this.logItems;
    };
    PutLogsRequest.prototype.setlogItems = function (logItems) {
        this.logItems = logItems;
    };
    PutLogsRequest.prototype.encodeLogItems = function () {
        return JSON.stringify(this.logItems);
    };
    return PutLogsRequest;
}(request_1.Request));
exports.PutLogsRequest = PutLogsRequest;
