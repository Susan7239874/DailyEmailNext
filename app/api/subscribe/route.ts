import { Resend } from "resend";
import { NextResponse } from "next/server";
export async function POST(request: Request) {
  const { email } = await request.json();
  console.log("🚀 ~ POST ~ email:", email);
  const resend = new Resend(process.env.RESEND_API_KEY);
  // 这里添加发送邮件的逻辑...
  //1-create an account
  const { error: CreateError } = await resend.contacts.create({
    email: email,
  });
  if (CreateError) {
    return NextResponse.json("Failed to create account", { status: 500 });
  }
  //2-add account to contact list
  const { error: addError } = await resend.contacts.segments.add({
    email: email,
    segmentId: "97c16a97-596a-409d-899c-6c17e5df3eb7",
  });
  if (addError) {
    return NextResponse.json({ error: addError.message }, { status: 500 });
  }
  return NextResponse.json("OK", { status: 200 });
}
