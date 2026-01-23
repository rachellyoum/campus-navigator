import express from "express";
import cors from "cors";
import { prisma } from "./prisma.js";
import "dotenv/config";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  })
);

app.get("/health", (_req, res) => res.json({ ok: true }));

app.get("/buildings", async (_req, res) => {
  const buildings = await prisma.building.findMany({
    select: { id: true, name: true, code: true, lat: true, lng: true },
    orderBy: { code: "asc" },
  });
  res.json(buildings);
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
