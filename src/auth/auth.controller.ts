import { Context, Hono } from "hono";
import { HttpStatus } from "../lib/http-status";
import type { LoginRequest, RegisterRequest } from "./auth.model";
import { AuthService } from "./auth.service";

const AuthController = new Hono();
AuthController.post("/", async (c: Context) => {
  const body: RegisterRequest = await c.req.json();
  const result = await AuthService.register(body);
  return c.json({ result }, HttpStatus.CREATED);
});

AuthController.post("/login", async (c: Context) => {
  const body: LoginRequest = await c.req.json();
  const result = await AuthService.login(c, body);
  return c.json({ result }, HttpStatus.OK);
});

export default AuthController;
