import os from "node:os";

const log = console.log;

log(os.platform())

log(os.arch())

log(os.hostname())

log(`${os.totalmem() / (1024 ** 3)} GiB`)

log(`${os.freemem() / (1024 ** 2)} MiB`)

log(`number of cpu cores: ${os.availableParallelism()}`)