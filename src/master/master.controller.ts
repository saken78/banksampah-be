import { Context, Hono } from "hono";
import { AuthGuard } from "../auth/auth.middleware";
import { HttpStatus } from "../lib/http-status";
import {
  ParamIdSchema,
  type CreateJenisSampahRequest,
  type DeleteJenisSampahRequest,
  type UpdateJenisSampahRequest,
} from "./master.model";
import { MasterService } from "./master.service";

export const MasterController = new Hono();

MasterController.use(AuthGuard);
MasterController.post("/jenis-sampah", async (c: Context) => {
  const body: CreateJenisSampahRequest = await c.req.json();
  const data = await MasterService.createSampah(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.get("/jenis-sampah", async (c: Context) => {
  const data = await MasterService.listJenisSampah();
  return c.json({ data }, HttpStatus.OK);
});

MasterController.get("/jenis-sampah/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const data = await MasterService.getJenisSampah(param);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.patch("/jenis-sampah/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdateJenisSampahRequest = await c.req.json();
  const data = await MasterService.updateJenisSampah(param.id, body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/jenis-sampah/delete", async (c: Context) => {
  const body: DeleteJenisSampahRequest = await c.req.json();
  const data = await MasterService.deleteSampah(body);
  return c.json({ data }, HttpStatus.OK);
});
