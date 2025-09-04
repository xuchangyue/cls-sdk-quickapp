"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Request = void 0;
var Request = (function () {
    function Request() {
        this.mParams = new Map();
    }
    Request.prototype.getParam = function (key) {
        if (this.mParams.has(key)) {
            return this.mParams.get(key) || "";
        }
        return "";
    };
    Request.prototype.setParam = function (key, value) {
        if (value == null) {
            this.mParams.set(key, "");
        }
        else {
            this.mParams.set(key, value);
        }
    };
    Request.prototype.getAllParams = function () {
        return this.mParams;
    };
    return Request;
}());
exports.Request = Request;
