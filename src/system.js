import os from "node:os";

export function displaySystemInfo() {
    console.table({
        Platform: os.platform(),
        Architecture: os.arch(),
        Hostname: os.hostname(),
        CPUCores: os.cpus().length,
        TotalMemory: `${(os.totalmem() / 1024 ** 3).toFixed(2)} GB`,
        FreeMemory: `${(os.freemem() / 1024 ** 3).toFixed(2)} GB`
    });
}