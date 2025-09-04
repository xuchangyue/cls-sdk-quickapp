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
var TencentCloudClsSDKException = (function (_super) {
    __extends(TencentCloudClsSDKException, _super);
    function TencentCloudClsSDKException(error, requestId) {
        if (requestId === void 0) { requestId = ""; }
        var _this = _super.call(this, error) || this;
        _this.requestId = requestId || "";
        return _this;
    }
    TencentCloudClsSDKException.prototype.getMessage = function () {
        return this.message;
    };
    TencentCloudClsSDKException.prototype.getRequestId = function () {
        return this.requestId;
    };
    TencentCloudClsSDKException.prototype.toString = function () {
        return ("[TencentCloudSDKException]" +
            "message:" +
            this.getMessage() +
            "  requestId:" +
            this.getRequestId());
    };
    TencentCloudClsSDKException.prototype.toLocaleString = function () {
        return ("[TencentCloudSDKException]" +
            "message:" +
            this.getMessage() +
            "  requestId:" +
            this.getRequestId());
    };
    return TencentCloudClsSDKException;
}(Error));
exports.default = TencentCloudClsSDKException;
