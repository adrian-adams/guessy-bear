
import { type Resource, ResourceSchema } from "../types";
import * as z from 'zod'

export const rawResources: Omit<Resource, 'slug'>[] = [
  {
    id: 1,
    firstName: "Alex",
    lastName: "Morgan",
    email: "alex.morgan@agency.test",
    phone: "+27821234501",
    picture: "https://i.pravatar.cc/300?img=12",
    role: "Resource",
    position: "ProjectManager",
    permissions: ["create", "read", "update", "delete"],
    isActive: true
  },
  {
    id: 2,
    firstName: "Jamie",
    lastName: "Wilson",
    email: "jamie.wilson@agency.test",
    phone: "+27821234502",
    picture: "https://i.pravatar.cc/300?img=47",
    role: "Resource",
    position: "Designer",
    permissions: ["read"],
    isActive: true
  },
  {
    id: 3,
    firstName: "Taylor",
    lastName: "Brooks",
    email: "taylor.brooks@agency.test",
    phone: "+27821234503",
    picture: "https://i.pravatar.cc/300?img=13",
    role: "Resource",
    position: "Developer",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 4,
    firstName: "Jordan",
    lastName: "Lee",
    email: "jordan.lee@agency.test",
    phone: "+27821234504",
    picture: "https://i.pravatar.cc/300?img=44",
    role: "Resource",
    position: "ProjectManager",
    permissions: ["create", "read", "update", "delete"],
    isActive: true 
  },
  {
    id: 5,
    firstName: "Casey",
    lastName: "Smith",
    email: "casey.smith@agency.test",
    phone: "+27821234505",
    picture: "https://i.pravatar.cc/300?img=49",
    role: "Resource",
    position: "Designer",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 6,
    firstName: "Sam",
    lastName: "Parker",
    email: "sam.parker@agency.test",
    phone: "+27821234506",
    picture: "https://i.pravatar.cc/300?img=11",
    role: "Resource",
    position: "Developer",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 7,
    firstName: "Riley",
    lastName: "Bennett",
    email: "riley.bennett@agency.test",
    phone: "+27821234507",
    picture: "https://i.pravatar.cc/300?img=45",
    role: "Resource",
    position: "Designer",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 8,
    firstName: "Morgan",
    lastName: "Davis",
    email: "morgan.davis@agency.test",
    phone: "+27821234508",
    picture: "https://i.pravatar.cc/300?img=32",
    role: "Resource",
    position: "ProjectManager",
    permissions: ["create", "read", "update", "delete"],
    isActive: true 
  },
  {
    id: 9,
    firstName: "Cameron",
    lastName: "Scott",
    email: "cameron.scott@agency.test",
    phone: "+27821234509",
    picture: "https://i.pravatar.cc/300?img=14",
    role: "Resource",
    position: "Developer",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 10,
    firstName: "Avery",
    lastName: "Thompson",
    email: "avery.thompson@agency.test",
    phone: "+27821234510",
    picture: "https://i.pravatar.cc/300?img=48",
    role: "Resource",
    position: "CopyWriter",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 11,
    firstName: "Drew",
    lastName: "Mitchell",
    email: "drew.mitchell@agency.test",
    phone: "+27821234511",
    picture: "https://i.pravatar.cc/300?img=15",
    role: "Resource",
    position: "Developer",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 12,
    firstName: "Quinn",
    lastName: "Roberts",
    email: "quinn.roberts@agency.test",
    phone: "+27821234512",
    picture: "https://i.pravatar.cc/300?img=46",
    role: "Resource",
    position: "ProjectManager",
    permissions: ["create", "read", "update", "delete"],
    isActive: true 
  },
  {
    id: 13,
    firstName: "Reese",
    lastName: "Anderson",
    email: "reese.anderson@agency.test",
    phone: "+27821234513",
    picture: "https://i.pravatar.cc/300?img=43",
    role: "Resource",
    position: "SocialMedia",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 14,
    firstName: "Finley",
    lastName: "Clark",
    email: "finley.clark@agency.test",
    phone: "+27821234514",
    picture: "https://i.pravatar.cc/300?img=16",
    role: "Guest",
    position: "Analytics",
    permissions: ["read"],
   isActive: true 
  },
  {
    id: 15,
    firstName: "Skyler",
    lastName: "Evans",
    email: "skyler.evans@agency.test",
    phone: "+27821234515",
    picture: "https://i.pravatar.cc/300?img=41",
    role: "Guest",
    position: "CopyWriter",
    permissions: ["read"],
    isActive: true 
  },
  {
    id: 16,
    firstName: "Adrian",
    lastName: "Adams",
    email: "adrian.adams@agency.test",
    phone: "+27821234515",
    picture: "https://i.pravatar.cc/300?img=50",
    role: "Admin",
    position: "Administrator",
    permissions: ["create", "read", "update", "delete"],
    isActive: true 
  },
];

export const resources = z.array(ResourceSchema).parse(rawResources)