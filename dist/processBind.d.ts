import { Model, Process } from "spinal-core-connectorjs";
export declare class ProcessBind extends Process {
    mapCB: {
        model: Model;
        callback: Function;
    }[];
    constructor();
    addBind(model: any, callback: any): void;
    unbind(model: any): void;
    onchange(): void;
    destructor(): void;
}
