import { Context, Hono } from "hono";
import { HttpStatus } from "../lib/http-status";
import type { CatatPenimbanganRequest } from "./penimbangan.model";
import { PenimbanganService } from "./penimbangan.service";
import { AuthGuard } from "../auth/auth.middleware";

const PenimbanganController = new Hono();
PenimbanganController.use(AuthGuard);
PenimbanganController.post("/", async (c: Context) => {
  const request: CatatPenimbanganRequest = await c.req.json();
  const result = await PenimbanganService.catat(request, c);
  return c.json(
    {
      result,
    },
    HttpStatus.OK,
  );
});

export default PenimbanganController;
