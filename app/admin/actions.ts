"use server";
import {redirect} from "next/navigation";
import bcrypt from "bcryptjs";
import {prisma} from "@/lib/prisma";
import {createSession,destroySession,getSession} from "@/lib/auth";
import {revalidatePath} from "next/cache";
export async function login(form:FormData){
 const email=String(form.get("email")||"").trim().toLowerCase(),password=String(form.get("password")||"");
 const admin=await prisma.admin.findUnique({where:{email}});
 if(!admin||!(await bcrypt.compare(password,admin.passwordHash)))redirect("/admin/login?error=1");
 await createSession(admin.id);redirect("/admin");
}
export async function logout(){await destroySession();redirect("/admin/login")}
export async function updateStatus(form:FormData){
 if(!await getSession())redirect("/admin/login");
 const id=String(form.get("id")),status=String(form.get("status"));
 const allowed=["NEW","CONTACTED","QUOTE_SENT","CONFIRMED","IN_PROGRESS","COMPLETED","CANCELLED"];
 if(!allowed.includes(status))throw new Error("Statut invalide");
 await prisma.serviceRequest.update({where:{id},data:{status:status as any}});
 revalidatePath("/admin");revalidatePath(`/admin/demandes/${id}`);
}
