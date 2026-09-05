const { proxySubstack } = require("../lib/substack.cjs");
exports.handler = () => proxySubstack("/archive", "text/html");
