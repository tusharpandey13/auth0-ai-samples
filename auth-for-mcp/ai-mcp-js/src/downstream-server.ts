import { loadDownstreamConfig } from "./config.js";
import { createDownstreamServer } from "./downstream-api.js";

const config = loadDownstreamConfig();
// Local demo: listen on the loopback interface only. Change the host to serve other machines.
createDownstreamServer(config).listen(config.port, "127.0.0.1", () => {
  console.log(`Downstream API listening on 127.0.0.1:${config.port}`);
});
