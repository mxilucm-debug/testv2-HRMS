import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkDatabase() {
  console.log('Checking database contents...');
  
  const leaveTypes = await prisma.leaveType.findMany();
  console.log('Leave types:', leaveTypes);
  
  const workspaces = await prisma.workspace.findMany();
  console.log('Workspaces:', workspaces);
  
  await prisma.$disconnect();
}

checkDatabase().catch(console.error);