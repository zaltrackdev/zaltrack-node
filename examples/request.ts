import { ZalTrackApiError, ZalTrackClient } from "@zaltrack/sdk";

const client = new ZalTrackClient({ apiKey: process.env.ZALTRACK_API_KEY });

try {
  // Any endpoint, including ones released after this SDK version.
  const response = await client.request("GET", "/account");
  if (response.kind === "json") console.log(response.data);
} catch (error) {
  if (error instanceof ZalTrackApiError) {
    console.error(`HTTP ${error.status}: ${error.message}`);
  } else {
    throw error;
  }
}
