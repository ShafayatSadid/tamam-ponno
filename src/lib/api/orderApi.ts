// src/lib/api/orderApi.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function createOrder(data: any) {
  const response = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  // ✅ রেসপন্সটা JSON কিনা চেক করা হচ্ছে
  const contentType = response.headers.get("content-type");
  let resData;

  if (contentType && contentType.includes("application/json")) {
    resData = await response.json();
  } else {
    // যদি JSON না হয়, তবে টেক্সট হিসেবে পড়া হবে (যেমন কোনো HTML এরর পেজ)
    const text = await response.text();
    throw new Error(text || `সার্ভার এরর: ${response.status}`);
  }

  if (!response.ok) {
    throw new Error(resData.message || "অর্ডার সফল হয়নি");
  }

  return resData;
}