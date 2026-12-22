import { cacheTag } from "next/cache";

export async function getBrandProducts(apiUrl: string) {
  "use cache";
  cacheTag("products"); 

  const response = await fetch(apiUrl);
  if (!response.ok) {
    throw new Error(`Products API returned ${response.status}`);
  }
  return response.json();
}