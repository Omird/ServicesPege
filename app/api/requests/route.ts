import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
const schema=z.object({
 type:z.enum(["SHOPPING","CLEANING"]),name:z.string().trim().min(2).max(100),
 phone:z.string().trim().min(6).max(30),email:z.union([z.string().email().max(150),z.literal("")]).optional(),
 city:z.string().trim().min(2).max(100),address:z.string().max(250).optional(),
 details:z.string().trim().min(10).max(3000),requestedDate:z.string().optional()
});
export async function POST(req:Request){
 try{
  const data=schema.parse(await req.json());
  const client=await prisma.client.create({data:{name:data.name,phone:data.phone,email:data.email||null,city:data.city,address:data.address||null}});
  const request=await prisma.serviceRequest.create({data:{
   reference:`SP-${Date.now().toString(36).toUpperCase()}`,type:data.type,clientId:client.id,
   details:data.details,city:data.city,address:data.address||null,
   requestedDate:data.requestedDate?new Date(`${data.requestedDate}T12:00:00`):null
  }});
  return NextResponse.json({ok:true,reference:request.reference},{status:201});
 }catch(e){if(e instanceof z.ZodError)return NextResponse.json({error:"Veuillez vérifier les champs du formulaire."},{status:400});console.error(e);return NextResponse.json({error:"Le service est temporairement indisponible. Contactez-nous par WhatsApp."},{status:503});}
}
