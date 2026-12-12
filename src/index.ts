import app from "./app";

export default {
  port: Bun.env.PORT_DEV,
  fetch: app.fetch,
};
