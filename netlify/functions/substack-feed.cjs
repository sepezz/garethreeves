const { proxySubstack } = require("../lib/substack.cjs");
exports.handler = () => proxySubstack("/feed", "application/rss+xml");
