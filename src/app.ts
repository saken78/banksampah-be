import { Context, Hono, type Env, type Input } from "hono";
import { rateLimiter } from "hono-rate-limiter";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import AuthController from "./auth/auth.controller";
import GlobalError from "./lib/error-handling";
import { winstonlogger } from "./lib/winston-logger";
import PenimbanganController from "./penimbangan/penimbangan.controller";
import { MasterController } from "./master/master.controller";
import TokenController from "./token/token.controller";
import { Bootstrap } from "./bootstrap/bootstrap.service";

const app = new Hono();

const limiter = rateLimiter({
  windowMs: 60 * 1000,
  limit: 5,
  keyGenerator: (c: Context<Env, string, Input>): string =>
    c.req.header("x-forwarded-for") || "unknown",
});

app.use(
  "/*",
  cors({
    origin:
      Bun.env.NODE_ENV === "production"
        ? Bun.env.CORS_ORIGIN_PROD
        : Bun.env.CORS_ORIGIN_DEV,
    credentials: true,
  }),
);

app.use("/*", logger());
app.use("/api/auth", limiter);
app
  .basePath("/api")
  .route("/auth", AuthController)
  .route("/token", TokenController)
  .route("/penimbangan", PenimbanganController)
  .route("/master", MasterController);
app.onError(GlobalError);

for (let i = 0; i < app.routes.length; i++) {
  const route = app.routes[i];
  winstonlogger.info(
    `[CE_VIOLET] | [METHOD] ${route?.method.padEnd(6)} | [ROUTE] ${route?.path}`,
  );
}

await Bootstrap();

export default app;
