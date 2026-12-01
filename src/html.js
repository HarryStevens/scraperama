import { load } from "cheerio";
import requester from "./requester.js";

export default function html(url, options) {
  return requester(load, url, options);
}
