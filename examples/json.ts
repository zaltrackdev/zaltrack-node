import { ZalTrackClient } from "@zaltrack/sdk";

const client = new ZalTrackClient({ apiKey: process.env.ZALTRACK_API_KEY });

const response = await client.searchZalando({ query: "nike trainers" });
console.log(JSON.stringify(response.data, null, 2));
