import { supabase } from "./supabase";
const API_BASE=(import.meta.env.VITE_API_URL||"http://localhost:5000").replace(/\/$/,"");
export async function api(path,options={}){
  if(!supabase)throw new Error("Supabase is not configured. Copy .env.example to .env and add your project URL and public key.");
  const {data,error}=await supabase.auth.getSession();
  if(error)throw error;
  const token=data?.session?.access_token;
  if(!token)throw new Error("Your session has expired. Sign in again.");
  const response=await fetch(API_BASE+"/api/v2"+path,{
    ...options,
    headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",...(options.headers||{})},
    body:options.body===undefined?undefined:options.body
  });
  const payload=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(payload.error||"Request failed ("+response.status+").");
  return payload;
}
