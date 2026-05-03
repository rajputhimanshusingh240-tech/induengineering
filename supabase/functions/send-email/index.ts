import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  const body = await req.json();

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "Indu Engineering <onboarding@resend.dev>",
      to: "rajputhimanshusingh240@gmail.com",
      subject: "New Indu Engineering Lead 🚀",
      html: `
        <h2>New Lead Received</h2>
        <p><b>Name:</b> ${body.first_name} ${body.last_name}</p>
        <p><b>Email:</b> ${body.email}</p>
        <p><b>Phone:</b> ${body.phone}</p>
        <p><b>Project:</b> ${body.project_type}</p>
        <p><b>Message:</b> ${body.message}</p>
      `
    })
  });

  return new Response("Email sent");
});