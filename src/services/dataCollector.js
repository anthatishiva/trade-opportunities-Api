import axios from "axios";

export async function fetchSectorNews(sector) {
  const query = `India ${sector} market news`;
  const url = `https://duckduckgo.com/?q=${query}&format=json`;

  const response = await axios.get(url);
  return response.data?.AbstractText || "No recent market data available.";
}
