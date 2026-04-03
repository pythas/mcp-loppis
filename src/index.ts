import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { search as searchBlocket, getAd as getBlocketAd } from "./blocket";
import { SORT_ORDERS, LOCATIONS, CATEGORIES, SUB_CATEGORIES } from "./blocket/types";

const server = new McpServer({
  name: "mcp-loppis",
  version: "1.0.0",
});

server.registerTool(
  "blocket_options",
  {
    description:
      "Returns all valid filter values for the search_blocket tool: sort orders, locations, categories, and sub-categories. Call this before searching if you need to know what filter values are available.",
    inputSchema: {},
  },
  async () => {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              sortOrders: [...SORT_ORDERS],
              locations: [...LOCATIONS],
              categories: [...CATEGORIES],
              subCategories: [...SUB_CATEGORIES],
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  "search_blocket",
  {
    description:
      "Search for second-hand items on Blocket, Sweden's largest marketplace. Use blocket_options to discover valid filter values.",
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
      sortOrder: z
        .enum(SORT_ORDERS)
        .optional()
        .describe("Sort order for results. Defaults to RELEVANCE."),
      locations: z
        .array(z.enum(LOCATIONS))
        .optional()
        .describe(
          "Filter by Swedish regions (e.g., ['STOCKHOLM', 'SKANE']). Omit to search all of Sweden."
        ),
      category: z
        .enum(CATEGORIES)
        .optional()
        .describe(
          "Filter by main category (e.g., 'ELEKTRONIK_OCH_VITVAROR', 'MOBLER_OCH_INREDNING')."
        ),
      subCategory: z
        .enum(SUB_CATEGORIES)
        .optional()
        .describe(
          "Filter by sub-category (e.g., 'DATORER', 'CYKEL'). Should be used together with category."
        ),
    },
  },
  async ({ query, page, limit, sortOrder, locations, category, subCategory }) => {
    const results = await searchBlocket({
      query,
      page,
      limit,
      sortOrder,
      locations,
      category,
      subCategory,
    });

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

server.registerTool(
  "get_blocket_ad",
  {
    description:
      "Fetches full details for a single Blocket ad by its ID. Use the ad_id from search results.",
    inputSchema: {
      id: z
        .string()
        .describe("The ad ID (e.g., '21369809'). Available as ad_id in search results."),
    },
  },
  async ({ id }) => {
    const ad = await getBlocketAd(id);
    const url = `https://www.blocket.se/recommerce/forsale/item/${id}`;

    const categoryPath = buildCategoryPath(ad.category);
    const extras = ad.extras.map((e) => `${e.label}: ${e.value}`).join("\n");

    const details = [
      `Title: ${ad.title}`,
      `Price: ${ad.price} SEK`,
      `Type: ${ad.adViewTypeLabel}`,
      `Location: ${ad.location.postalName} (${ad.location.postalCode})`,
      `Category: ${categoryPath}`,
      extras ? `Details:\n${extras}` : null,
      `Description: ${ad.description}`,
      `Images: ${ad.images.length} image(s)`,
      ...ad.images.map((img) => `  - ${img.uri}`),
      `Last edited: ${ad.meta.edited}`,
      ad.disposed ? "NOTE: This ad has been marked as disposed/sold." : null,
      ad.meta.isInactive ? "NOTE: This ad is inactive." : null,
      `URL: ${url}`,
    ]
      .filter(Boolean)
      .join("\n");

    return {
      content: [
        {
          type: "text",
          text: details,
        },
      ],
    };
  }
);

function buildCategoryPath(category: {
  value: string;
  parent?: { value: string; parent?: { value: string } };
}): string {
  const parts: string[] = [];
  let current:
    | { value: string; parent?: { value: string; parent?: { value: string } } }
    | undefined = category;
  while (current) {
    parts.unshift(current.value);
    current = current.parent as typeof current | undefined;
  }
  return parts.join(" > ");
}

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Loppis MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
