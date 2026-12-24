import { Context, Hono } from "hono";
import { AuthGuard } from "../auth/auth.middleware";
import { HttpStatus } from "../lib/http-status";
import {
  BankSampahPaginationSchema,
  JenisSampahPaginationSchema,
  PengepulPaginationSchema,
  WargaPaginationSchema,
} from "../lib/pagination";
import {
  ParamIdSchema,
  type CreateBankSampahRequest,
  type CreateHargaBSIRequest,
  type CreateJenisSampahBSURequest,
  type CreateJenisSampahPengepulRequest,
  type CreateJenisSampahRequest,
  type CreatePengepulRequest,
  type CreateWargaRequest,
  type DeleteBankSampahRequest,
  type DeleteHargaBSIRequest,
  type DeleteHargaBSURequest,
  type DeleteHargaPengepulRequest,
  type DeleteJenisSampahRequest,
  type DeletePengepulRequest,
  type UpdateBankSampahRequest,
  type UpdateHargaBSIRequest,
  type UpdateJenisSampahBSURequest,
  type UpdateJenisSampahPengepulRequest,
  type UpdateJenisSampahRequest,
  type UpdatePengepulRequest,
  type UpdateWargaRequest,
} from "./master.model";
import { MasterService } from "./master.service";

export const MasterController = new Hono();

MasterController.use(AuthGuard);
MasterController.post("/jenis-sampah", async (c: Context) => {
  const body: CreateJenisSampahRequest = await c.req.json();
  const data = await MasterService.createJenisSampah(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.post("/jenis-sampah/bsi", async (c: Context) => {
  const body: CreateHargaBSIRequest = await c.req.json();
  const data = await MasterService.createHargaSampahBSI(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.post("/jenis-sampah/bsu", async (c: Context) => {
  const body: CreateJenisSampahBSURequest = await c.req.json();
  const data = await MasterService.createHargaSampahBSU(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.post("/jenis-sampah/pengepul", async (c: Context) => {
  const body: CreateJenisSampahPengepulRequest = await c.req.json();
  const data = await MasterService.createHargaSampahPengepul(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.get("/jenis-sampah/bsi", async (c: Context) => {
  const query = JenisSampahPaginationSchema.parse(c.req.query());
  const data = await MasterService.listJenisSampahBSI(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.get("/jenis-sampah/bsu", async (c: Context) => {
  const query = JenisSampahPaginationSchema.parse(c.req.query());
  const data = await MasterService.listJenisSampahBSU(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.get("/jenis-sampah/pengepul", async (c: Context) => {
  const query = JenisSampahPaginationSchema.parse(c.req.query());
  const data = await MasterService.listJenisSampahPengepul(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.get("/jenis-sampah", async (c: Context) => {
  const query = JenisSampahPaginationSchema.parse(c.req.query());
  const data = await MasterService.getJenisSampah(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.get("/jenis-sampah/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const data = await MasterService.getJenisSampahById(param);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.patch("/jenis-sampah/bsi/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdateHargaBSIRequest = await c.req.json();
  const data = await MasterService.updateHargaSampahBSI(param.id, body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.patch("/jenis-sampah/bsu/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdateJenisSampahBSURequest = await c.req.json();
  const data = await MasterService.updateHargaSampahBSU(param.id, body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.patch("/jenis-sampah/pengepul/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdateJenisSampahPengepulRequest = await c.req.json();
  const data = await MasterService.updateHargaSampahPengepul(param.id, body);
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
  const data = await MasterService.deleteJenisSampah(body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/jenis-sampah/bsi/delete", async (c: Context) => {
  const body: DeleteHargaBSIRequest = await c.req.json();
  const data = await MasterService.deleteHargaBSI(body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/jenis-sampah/bsu/delete", async (c: Context) => {
  const body: DeleteHargaBSURequest = await c.req.json();
  const data = await MasterService.deleteHargaBSU(body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/jenis-sampah/pengepul/delete", async (c: Context) => {
  const body: DeleteHargaPengepulRequest = await c.req.json();
  const data = await MasterService.deleteHargaPengepul(body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/bank-sampah", async (c: Context) => {
  const body: CreateBankSampahRequest = await c.req.json();
  const data = await MasterService.createBankSampah(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.get("/bank-sampah", async (c: Context) => {
  const query = BankSampahPaginationSchema.parse(c.req.query());
  const data = await MasterService.listBankSampah(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.get("/bank-sampah/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const data = await MasterService.getBankSampah(param.id);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.patch("/bank-sampah/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdateBankSampahRequest = await c.req.json();
  const data = await MasterService.updateBankSampah(param.id, body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/bank-sampah/delete", async (c: Context) => {
  const body: DeleteBankSampahRequest = await c.req.json();
  const data = await MasterService.deleteBankSampah(body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/pengepul", async (c: Context) => {
  const body: CreatePengepulRequest = await c.req.json();
  const data = await MasterService.createPengepul(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.get("/pengepul", async (c: Context) => {
  const query = PengepulPaginationSchema.parse(c.req.query());
  const data = await MasterService.listPengepul(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.patch("/pengepul/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdatePengepulRequest = await c.req.json();
  const data = await MasterService.updatePengepul(param.id, body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/pengepul/delete", async (c: Context) => {
  const body: DeletePengepulRequest = await c.req.json();
  const data = await MasterService.deletePengepul(body);
  return c.json({ data }, HttpStatus.OK);
});

MasterController.post("/warga", async (c: Context) => {
  const body: CreateWargaRequest = await c.req.json();
  const data = await MasterService.createWarga(body);
  return c.json({ data }, HttpStatus.CREATED);
});

MasterController.get("/warga", async (c: Context) => {
  const query = WargaPaginationSchema.parse(c.req.query());
  const data = await MasterService.listWarga(query);
  return c.json({ ...data }, HttpStatus.OK);
});

MasterController.patch("/warga/:id", async (c: Context) => {
  const param = ParamIdSchema.parse(c.req.param());
  const body: UpdateWargaRequest = await c.req.json();
  const data = await MasterService.updateWarga(param.id, body);
  return c.json({ data }, HttpStatus.CREATED);
});
