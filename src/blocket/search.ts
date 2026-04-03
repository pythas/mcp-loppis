import { SearchParams, SearchResult } from "./types";

export async function search(params: SearchParams): Promise<SearchResult> {
  const url = new URL('https://blocket-api.se/v1/search');

  url.searchParams.append('query', params.query);

  url.searchParams.append("page", (params.page || 1).toString());

  if (params.sortOrder) {
    url.searchParams.append('sort_order', params.sortOrder);
  }

  if (params.locations) {
    params.locations.forEach(location => {
      url.searchParams.append('locations', location);
    });
  }

  if (params.category) {
    url.searchParams.append('category', params.category);
  }


  if (params.subCategory) {
    url.searchParams.append('sub_category', params.subCategory);
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Blocket API returned an error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const metadata = data.metadata;

    const limit = params.limit || 20;
    const documents = data.docs.slice(0, limit);

    return {
      documents,
      pageInfo: {
        count: documents.length,
        total_results: metadata.result_size?.match_count || 0,
        current_page: metadata.paging?.current || 1,
        last_page: metadata.paging?.last || 1,
        is_end_of_paging: metadata.is_end_of_paging ?? false,
      },
    };

  } catch (error) {
    throw new Error("Failed to execute Blocket search.", { cause: error });
  }

}
