import { crawlSite } from "./crawl-site.js";
import { extractData } from "./extract-data.js";
import { handleImages } from "./handle-images.js";

const command = process.argv[2];

if (command === "crawl") {
  await crawlSite();
} else if (command === "extract") {
  await extractData();
} else if (command === "images") {
  await handleImages();
} else {
  console.error("Usage: npm run crawl | npm run extract | npm run images");
  process.exit(1);
}
