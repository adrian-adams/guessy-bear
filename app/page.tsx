import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Link from "next/link"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button";
import BrandSelect from "@/components/BrandSelect";
import { navigationRoutes } from "@/lib/routes";
import { redirect } from "next/navigation";

export async function Brands() {
  const brands = await prisma.brand.findMany({
    include: { accounts: { include: { invoices: true } } }
  })

  return brands
}

export default async function Home() {
  const filteredBrands = navigationRoutes.filter(i => i.page?.includes('Home'))

  const brands = await prisma.brand.findMany({
    include: { accounts: { include: { invoices: true } } }
  })

  return (
    <div className="h-screen flex flex-col items-center justify-center p-8">
      <BrandSelect />
      <ul className="mt-4 space-y-2">
        <li>
          <Link href="/jobs">Counselor</Link>
        </li>
        <li>
          <Link href="/jobs">Baking</Link>
        </li>
        <li>
          <Link href="/jobs">Factory</Link>
        </li>
      </ul>
    </div>
  );
}
