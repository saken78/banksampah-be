import { Context, Hono } from "hono";
import type { RegisterRequest } from "./auth.model";
import { AuthService } from "./auth.service";
import { HttpStatus } from "../lib/http-status";

const AuthController = new Hono();
AuthController.post("/", async (c: Context) => {
  const body: RegisterRequest = await c.req.json();
  const result = await AuthService.register(body);
  return c.json({ result }, HttpStatus.CREATED);
});

export default AuthController;
