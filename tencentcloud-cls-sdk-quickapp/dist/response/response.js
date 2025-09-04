"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Response = void 0;
var Response = (function () {
    function Response() {
        this.httpStatusCode = 0;
        this.mHeaders = {};
        this.errorCode = "";
        this.errorMessage = "";
    }
    Response.prototype.getHeader = function (key) {
        return this.mHeaders[key] ? this.mHeaders[key] : [];
    };
    Response.prototype.setHttpStatusCode = function (code) {
        this.httpStatusCode = code;
    };
    Response.prototype.setErrorCode = function (code) {
        this.errorCode = code;
    };
    Response.prototype.setErrorMessage = function (errMessage) {
        this.errorMessage = errMessage;
    };
    Response.prototype.getHttpStatusCode = function () {
        return this.httpStatusCode;
    };
    Response.prototype.getErrorCode = function () {
        return this.errorCode;
    };
    Response.prototype.getErrorMessage = function () {
        return this.errorMessage;
    };
    Response.prototype.setAllHeaders = function (headers) {
        this.mHeaders = headers;
    };
    Response.prototype.getAllHeaders = function () {
        return this.mHeaders;
    };
    return Response;
}());
exports.Response = Response;
