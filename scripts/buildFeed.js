import fs from 'fs';
import yaml from 'yaml';
import XMLBuilder from 'fast-xml-builder';

const now = new Date();
const builder = new XMLBuilder({
  ignoreAttributes: false,
  format: true,
  suppressEmptyNode: true,
  processEntities: false
});

const yamlFile            = fs.readFileSync("src/feed.yaml", "utf8");
const yamlContent         = yaml.parse(yamlFile);
yamlContent.copyright     = `copyright ${now.getFullYear()} ceri enn`;
yamlContent.lastBuildDate = now.toUTCString();

const feedItems = yamlContent.item;
feedItems.forEach(item => {
  item.guid = { "#text": item.version, "@_isPermaLink": false };
  item.description = `<![CDATA[<p>${item.description}</p>]]>`
  delete item.version;
});

const yamlRestruct  = {
  "?xml": {
    "@_version":  "1.0",
    "@_encoding": "UTF-8"
  },
  rss: {
    channel:          yamlContent,
    "@_version":      "2.0",
    "@_xmlns:atom":   "http://www.w3.org/2005/Atom",
    "@_xmlns:ceri":   "https://cering.dev"
  }
};

const xmlOut = builder.build(yamlRestruct);

export const buildFeed = () => {
  fs.writeFileSync('static/rss.xml', xmlOut);
};