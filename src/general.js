import fs from "node:fs";
import { fakerHU as faker } from "@faker-js/faker";

const file = new URL("../public/test.json", import.meta.url);

function generateRandomData() {
  const data = {
    fullName: faker.person.fullName(),
    bloodPressure: `${randomInt(90, 120)}/${randomInt(60, 80)}`,
  };

  let existing = [];

  if (fs.existsSync(file)) {
    existing = JSON.parse(fs.readFileSync(file, "utf8"));
  }

  existing.push(data);

  fs.writeFileSync(file, JSON.stringify(existing, null, 2), "utf8");
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

generateRandomData();
