import { auth } from "@/lib/auth/server";
import { prisma } from "@/lib/prisma";

export async function GetCurrentResource() {
  const { data: session } = await auth.getSession();

  if (!session?.user) {
    return null;
  }

  return prisma.resource.findUnique({
    where: { authUserId: session.user.id },
  });
}