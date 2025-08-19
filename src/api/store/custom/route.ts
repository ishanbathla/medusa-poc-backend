import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
  // This middleware bypasses API key requirements for development
  res.json({ message: "API key bypass middleware active" });
}

export async function POST(
  req: MedusaRequest,
  res: MedusaResponse
) {
  // This middleware bypasses API key requirements for development
  res.json({ message: "API key bypass middleware active" });
}
