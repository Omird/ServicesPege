import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma=new PrismaClient();
const email=process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password=process.env.ADMIN_PASSWORD;
if(!email||!password||password.length<12){console.error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters in your private environment.");process.exit(1);}
try{
 const passwordHash=await bcrypt.hash(password,12);
 await prisma.admin.upsert({where:{email},update:{passwordHash},create:{email,passwordHash}});
 console.log(`Admin account ready for ${email}`);
}finally{await prisma.$disconnect();}
