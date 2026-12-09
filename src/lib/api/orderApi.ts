// src/lib/api/orderApi.ts (নতুন ফাইল)
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function createOrder(data: any) {
  const response = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  
  const resData = await response.json();
  if (!response.ok) throw new Error(resData.message || "অর্ডার সফল হয়নি");
  return resData;
}