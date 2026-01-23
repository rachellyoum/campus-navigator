import { prisma } from "./prisma.js";
import "dotenv/config";

async function main() {
  await prisma.edge.deleteMany();
  await prisma.node.deleteMany();
  await prisma.building.deleteMany();

  await prisma.building.createMany({
    data: [
      { code: "AQ", name: "Academic Quadrangle", lat: 49.2782, lng: -122.9193 },
      { code: "SUB", name: "Student Union Building", lat: 49.2786, lng: -122.9157 },
    ],
  });

  console.log("Seeded buildings.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
