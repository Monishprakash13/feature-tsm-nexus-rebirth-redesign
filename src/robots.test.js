const fs = require("fs");
const path = require("path");

describe("public robots.txt", () => {
  let contents;

  beforeAll(() => {
    contents = fs.readFileSync(path.resolve(process.cwd(), "public", "robots.txt"), "utf8");
  });

  test("contains valid crawler directives rather than an application document", () => {
    expect(contents).toMatch(/^User-agent: \*$/m);
    expect(contents).toMatch(/^Allow: \/$/m);
    expect(contents).toMatch(/^Sitemap: https:\/\/www\.tsmnexus\.com\/sitemap\.xml$/m);
    expect(contents).not.toMatch(/<html|<!doctype/i);
  });

  test("leaves noindex pages crawlable so crawlers can see their directives", () => {
    expect(contents).not.toMatch(/^Disallow: \/admin(?:\/|$)/im);
  });
});
