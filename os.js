const os = require("os");

console.log(os.platform());

console.log(os.arch());

const cpu = os.cpus();

console.log(cpu.length + " core");
console.log("Model " + cpu[0].model);
