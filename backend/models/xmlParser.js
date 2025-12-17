const fs = require("fs");
const xml2js = require("xml2js");
const path = require("path");

async function parseXML() {
  try {
    const xmlPath = path.join(__dirname, "../xml/properties.xml");
    const xmlData = fs.readFileSync(xmlPath, "utf-8");

    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(xmlData);

    const properties = result.properties.property;

    // Ensure properties is an array
    const props = Array.isArray(properties) ? properties : [properties];

    const formattedProperties = props.map((item) => ({
      title: item.title,
      price: item.price._ || item.price,
      description: item.description,
      bedrooms: parseInt(item.bedrooms) || 0,
      bathrooms: parseInt(item.bathrooms) || 0,
      size: item.area_sqft._ || item.area_sqft,
      images: Array.isArray(item.images.image)
        ? item.images.image
        : [item.images.image],
    }));

    console.log("XML Data Imported Successfully");
    return formattedProperties;
  } catch (error) {
    console.error("Error parsing XML:", error);
    return [];
  }
}

module.exports = parseXML;
