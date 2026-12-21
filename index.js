
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "dark-bhoot-sandhya",
  version: "1.0.0"
});

server.tool(
  "create_horror_short",
  "Create a Bengali short video script",
  {
    title: z.string(),
    setting: z.string().optional()
  },
  async ({ title, setting }) => ({
    content: [{
      type: "text",
      text: `DARK – ভূত সন্ধ্যা 👻

শিরোনাম: ${title}

স্থান: ${setting || "একটি নির্জন গ্রাম"}

হুক:
রাত গভীর। হঠাৎ ঘটে গেল এক অদ্ভুত ঘটনা!

গল্প:
${title}। এই রহস্যের শেষ কোথায়, তা জানতে পুরো গল্প শুনুন।

সমাপ্তি:
এমন আরও রহস্যময় গল্প শুনতে DARK – ভূত সন্ধ্যা সঙ্গে থাকুন।`
    }]
  })
);

server.tool(
  "create_video_prompts",
  "Create cinematic video prompts",
  {
    title: z.string(),
    scenes: z.number().int().min(1).max(10).default(4)
  },
  async ({ title, scenes }) => ({
    content: [{
      type: "text",
      text: Array.from({ length: scenes }, (_, i) =>
        `Scene ${i + 1}: Cinematic realistic Bengali video, ${title}, dark atmosphere, dramatic lighting, 4K, 16:9.`
      ).join("\n\n")
    }]
  })
);

server.tool(
  "create_youtube_seo",
  "Create Bengali YouTube SEO",
  {
    title: z.string()
  },
  async ({ title }) => ({
    content: [{
      type: "text",
      text: `Title: ${title}

Description:
DARK – ভূত সন্ধ্যা 👻 এর নতুন ভিডিও।

Tags:
বাংলা গল্প, রহস্য, Bengali story, horror shorts, DARK BHOOT SANDHYA`
    }]
  })
);

const transport = new StdioServerTransport();
await server.connect(transport);
