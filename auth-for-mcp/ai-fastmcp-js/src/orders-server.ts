import { loadOrdersApiConfig } from "./config.js";
import { createOrdersServer } from "./orders-api.js";

const config = loadOrdersApiConfig();
// Local demo: listen on the loopback interface only. Change the host to serve other machines.
createOrdersServer(config).listen(config.port, "127.0.0.1", () => {
  console.log(`Orders API listening on 127.0.0.1:${config.port}`);
});
