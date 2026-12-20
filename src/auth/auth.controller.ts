import { Context, Hono } from "hono";
import { HttpStatus } from "../lib/http-status";
import { AuthGuard, RequireSuperUser } from "./auth.middleware";
import type { LoginRequest, RegisterRequest } from "./auth.model";
import { AuthService } from "./auth.service";

const AuthController = new Hono();

AuthController.post("/login", async (c: Context) => {
  const body: LoginRequest = await c.req.json();
  const result = await AuthService.login(c, body);
  return c.json({ result }, HttpStatus.OK);
});

AuthController.post("/", RequireSuperUser, async (c: Context) => {
  const body: RegisterRequest = await c.req.json();
  const result = await AuthService.register(body);
  return c.json({ result }, HttpStatus.CREATED);
});

AuthController.use("*", AuthGuard);
AuthController.get("/me", async (c: Context) => {
  const result = await AuthService.me(c);
  return c.json({ result }, HttpStatus.OK);
});

AuthController.post("/logout", async (c: Context) => {
  const result = await AuthService.logout(c);
  return c.json({ result }, HttpStatus.OK);
});

AuthController.delete("/delete", async (c: Context) => {
  const result = await AuthService.deleteAccount(c);
  return c.json({ result }, HttpStatus.OK);
});

export default AuthController;
