import proj4 from "proj4";

proj4.defs(
  "EPSG:3414",
  "+proj=tmerc +lat_0=1.366666666666667 +lon_0=103.8333333333333 +k=1 +x_0=28001.642 +y_0=38744.572 +ellps=WGS84 +units=m +no_defs"
);

function convertPolygon3414To4326(coords) {
  return coords.map(([x, y]) => proj4("EPSG:3414", "EPSG:4326", [x, y]));
}

function convertMultiPolygon3414To4326(multiCoords) {
  return multiCoords.map((poly) =>
    poly[0].map(([x, y]) => proj4("EPSG:3414", "EPSG:4326", [x, y]))
  );
}

function polygonToWKT(coords4326) {
  const coordString = coords4326
    .map(([lon, lat]) => `${lon} ${lat}`)
    .join(", ");
  return `POLYGON((${coordString}))`;
}

function multiPolygonToWKT(multi4326) {
  const polygonStrings = multi4326
    .map((poly) =>
      `((${poly.map(([lon, lat]) => `${lon} ${lat}`).join(", ")}))`
    )
    .join(", ");
  return `MULTIPOLYGON(${polygonStrings})`;
}

export function convertGeometryToWKT(geometry) {
  if (geometry.type === "Polygon") {
    const coords4326 = convertPolygon3414To4326(geometry.coordinates[0]);
    return polygonToWKT(coords4326);
  }

  if (geometry.type === "MultiPolygon") {
    const multi4326 = convertMultiPolygon3414To4326(geometry.coordinates);
    return multiPolygonToWKT(multi4326);
  }

  throw new Error(`Unsupported geometry type: ${geometry.type}`);
}
