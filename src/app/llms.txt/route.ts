import { buildLlms, textResponse } from "@/lib/llms";

export async function GET() {
  return textResponse(await buildLlms(false));
}
