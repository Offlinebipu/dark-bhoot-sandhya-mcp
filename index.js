import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "dark-bhoot-sandhya",
  version: "1.0.0"
});

server.tool(
  "create_horror_short",
  "Create a Bengali horror short video script",
  {
    title: z.string().describe("Story title"),
    setting: z.string().optional().describe("Story location")
  },
  async ({ title, setting }) => {
    const place = setting || "একটি নির্জন গ্রাম";
    const story = `শিরোনাম: ${title}

হুক:
রাত গভীর। হঠাৎ এমন কিছু ঘটল, যা কেউ কল্পনাও করেনি!

গল্প:
রাত তখন প্রায় বারোটা। ${place}-এ একা হাঁটছিল একজন মানুষ। হঠাৎ পেছন থেকে কেউ তার নাম ধরে ডাকল। সে ফিরে তাকিয়ে দেখল, সেখানে কেউ নেই। আবার ডাক এল। এবার তার সামনে দাঁড়িয়ে থাকা ছায়াটি ধীরে ধীরে তার নিজের চেহারা ধারণ করল!

শেষের টুইস্ট:
পরদিন সকালে সেখানে তার ফোন পাওয়া গেল। কিন্তু মানুষটিকে আর কখনো খুঁজে পাওয়া যায়নি।

সমাপ্তি:
এমন আরও রহস্যময় গল্প শুনতে সঙ্গে থাকুন DARK – ভূত সন্ধ্যা। ভিডিওটি লাইক, শেয়ার ও চ্যানেলটি সাবস্ক্রাইব করুন।`;

    return { content: [{ type: "text", text: story }] };
  }
);

server.tool(
  "create_video_prompts",
  "Create cinematic AI video scene prompts",
  {
    title: z.string(),
    scenes: z.number().int().min(1).max(10).default(4)
  },
  async ({ title, scenes }) => {
    const prompts = Array.from({ length: scenes }, (_, i) =>
      `Scene ${i + 1}: Cinematic realistic Bengali horror film, based on "${title}", dark atmosphere, mysterious shadows, dramatic lighting, realistic environment, 4K, 16:9. Maintain consistent characters and locations.`
    );
    return { content: [{ type: "text", text: prompts.join("\n\n") }] };
  }
);

server.tool(
  "create_youtube_seo",
  "Create Bengali YouTube title, description and tags",
  {
    title: z.string()
  },
  async ({ title }) => {
    const result = `YouTube Title: ${title} | বাংলা ভৌতিক গল্প | DARK – ভূত সন্ধ্যা

Description:
শুনুন এক রহস্যময় ও গা ছমছমে বাংলা ভৌতিক গল্প। শেষ পর্যন্ত দেখুন!

Channel: DARK – ভূত সন্ধ্যা 👻

Tags:
বাংলা ভূতের গল্প, horror story bangla, Bengali horror, ghost story, dark bhoot sandhya, horror shorts`;
    return { content: [{ type: "text", text: result }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
