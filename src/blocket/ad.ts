import { Ad } from "./types";

export async function getAd(id: string): Promise<Ad> {
  const url = `https://blocket-api.se/v1/ad/recommerce?id=${encodeURIComponent(id)}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Blocket API returned an error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const itemData = data.loaderData?.["item-recommerce"]?.itemData;

    if (!itemData) {
      throw new Error("Ad not found or unexpected response structure.");
    }

    return {
      title: itemData.title,
      description: itemData.description,
      price: itemData.price,
      location: {
        postalCode: itemData.location?.postalCode,
        postalName: itemData.location?.postalName,
        countryCode: itemData.location?.countryCode,
        position: itemData.location?.position
          ? {
              lat: itemData.location.position.lat,
              lng: itemData.location.position.lng,
              accuracy: itemData.location.position.accuracy,
            }
          : undefined,
      },
      category: itemData.category,
      extras: itemData.extras ?? [],
      images: (itemData.images ?? []).map(
        (img: { uri: string; width: number; height: number }) => ({
          uri: img.uri,
          width: img.width,
          height: img.height,
        })
      ),
      meta: {
        adId: itemData.meta?.adId,
        edited: itemData.meta?.edited,
        isInactive: itemData.meta?.isInactive ?? false,
      },
      disposed: itemData.disposed ?? false,
      adViewTypeLabel: itemData.adViewTypeLabel,
      isWebstore: itemData.isWebstore ?? false,
    };
  } catch (error) {
    throw new Error("Failed to fetch Blocket ad.", { cause: error });
  }
}
