"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProcessBind = void 0;
const spinal_core_connectorjs_1 = require("spinal-core-connectorjs");
class ProcessBind extends spinal_core_connectorjs_1.Process {
    constructor() {
        super([]);
        this.mapCB = [];
    }
    addBind(model, callback) {
        model.bind(this, false);
        this.mapCB.push({ model, callback });
    }
    unbind(model) {
        for (const item of this.mapCB) {
            if (model === item.model) {
                model.unbind(this);
                const index = this.mapCB.indexOf(item);
                if (index > -1) {
                    this.mapCB.splice(index, 1);
                }
                break;
            }
        }
    }
    onchange() {
        console.log("ProcessBind onchange called");
        for (const item of this.mapCB) {
            const { model, callback } = item;
            if (model.has_been_directly_modified()) {
                callback();
            }
        }
    }
    destructor() {
        super.destructor();
    }
}
exports.ProcessBind = ProcessBind;
//# sourceMappingURL=processBind.js.map