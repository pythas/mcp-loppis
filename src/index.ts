import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { search as searchBlocket } from "./blocket";

const server = new McpServer({
  name: "mcp-loppis",
  version: "1.0.0",
});

server.registerTool(
  "search_blocket",
  {
    inputSchema: {
      query: z.string().describe("The search term (e.g., 'vintage camera', 'volvo v90')."),
      page: z
        .number()
        .int()
        .min(1)
        .optional()
        .default(1)
        .describe(
          "The page number to retrieve. Use this to 'load more' if the previous response showed more results are available."
        ),
      limit: z
        .number()
        .int()
        .min(1)
        .max(50)
        .optional()
        .default(20)
        .describe(
          "The number of items to return. Use a lower limit (5-10) for quick summaries, or higher (20+) for detailed browsing."
        ),
    },
  },
  async ({ query, page, limit }) => {
    const results = await searchBlocket({ query, page, limit });

    const summary = [
      `Found ${results.pageInfo.total_results} total items.`,
      `Showing ${results.pageInfo.count} results on page ${results.pageInfo.current_page} of ${results.pageInfo.last_page}.`,
      results.pageInfo.is_end_of_paging
        ? "This is the last page."
        : "More results are available on the next page.",
    ].join(" ");

    const ads = results.documents.map((ad) => ({
      title: ad.heading,
      price: ad.price?.amount ? `${ad.price.amount} ${ad.price.currency_code}` : "Price not listed",
      location: ad.location,
      date: ad.timestamp,
      url: ad.canonical_url,
    }));

    return {
      content: [
        {
          type: "text",
          text: `${summary}\n\n${JSON.stringify(ads, null, 2)}`,
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Loppis MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
