"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductTabs({ description }: { description: string }) {
  return (
    <div className="w-full">
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="w-full justify-start border-b border-border/40 rounded-none bg-transparent h-auto p-0 mb-6">
          <TabsTrigger
            value="description"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 text-base font-semibold"
          >
            Description
          </TabsTrigger>
          <TabsTrigger
            value="exchange"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 text-base font-semibold"
          >
            Exchange Policy
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="description" className="text-muted-foreground leading-relaxed">
          <div 
            className="prose prose-sm md:prose-base max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: description || "কোনো বিবরণ নেই।" }} 
            // নোট: আপনার ডেসক্রিপশন যদি Markdown বা HTML হয়, সেভাবে রেন্ডার করতে হবে।
          />
        </TabsContent>
        
        <TabsContent value="exchange" className="text-muted-foreground leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li>পণ্য হাতে পাওয়ার ৭ দিনের মধ্যে এক্সচেঞ্জ করা যাবে।</li>
            <li>পণ্য অব্যবহৃত এবং অরিজিনাল ট্যাগ সহ থাকতে হবে।</li>
            <li>এক্সচেঞ্জের জন্য ডেলিভারি চার্জ গ্রাহককে বহন করতে হবে।</li>
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}