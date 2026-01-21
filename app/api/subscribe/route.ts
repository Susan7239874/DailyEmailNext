export async function POST(request: Request) {
  const { email } = await request.json();
  console.log("🚀 ~ POST ~ email:", email);
  return new Response('OK', { status: 200 });
}

