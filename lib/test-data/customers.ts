import { type Customer, CustomerSchema } from "../types";
import * as z from 'zod'

export const rawCustomer: Omit<Customer, 'slug'>[] = [
  {
    id: 1,
    name: "Greenleaf Organics",
    contact: {
      firstName: "Olivia",
      lastName: "Martin",
      email: "olivia@greenleaf.test",
      phone: "+27821234501",
    },
    createdAt: "2025-11-12",
  },
  {
    id: 2,
    name: "Urban Grind Coffee",
    contact: {
      firstName: "Daniel",
      lastName: "Jacobs",
      email: "daniel@urbangrind.test",
      phone: "+27821234502",
    },
    createdAt: "2025-11-18",
  },
  {
    id: 3,
    name: "Coastal Living",
    contact: {
      firstName: "Sophie",
      lastName: "Williams",
      email: "sophie@coastalliving.test",
      phone: "+27821234503",
    },
    createdAt: "2025-12-02",
  },
  {
    id: 4,
    name: "Apex Fitness",
    contact: {
      firstName: "Michael",
      lastName: "Smith",
      email: "michael@apexfitness.test",
      phone: "+27821234504",
    },
    createdAt: "2025-12-15",
  },
  {
    id: 5,
    name: "Little Fern Nursery",
    contact: {
      firstName: "Emma",
      lastName: "Petersen",
      email: "emma@littlefern.test",
      phone: "+27821234505",
    },
    createdAt: "2026-01-08",
  },
  {
    id: 6,
    name: "Maison Interiors",
    contact: {
      firstName: "Lucas",
      lastName: "Botha",
      email: "lucas@maison.test",
      phone: "+27821234506",
    },
    createdAt: "2026-01-21",
  },
  {
    id: 7,
    name: "Cape Trail Adventures",
    contact: {
      firstName: "Chloe",
      lastName: "Naidoo",
      email: "chloe@capetrail.test",
      phone: "+27821234507",
    },
    createdAt: "2026-02-04",
  },
  {
    id: 8,
    name: "Golden Hour Studio",
    contact: {
      firstName: "Ethan",
      lastName: "Meyer",
      email: "ethan@goldenhour.test",
      phone: "+27821234508",
    },
    createdAt: "2026-02-19",
  },
];

export const customers = z.array(CustomerSchema).parse(rawCustomer)
