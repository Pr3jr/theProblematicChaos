import * as shapefile from "shapefile";
import path from "path";
import { insertBuildingInstance } from "./dbInsert.js";
import { mapFeatureToDB } from "./mapper.js";
import { convertGeometryToWKT } from "./geometry.js";

export async function inspectUploadedShapefile(shpPath, dbfPath) {
  const shpName = path.basename(shpPath, ".shp");
  //const dbfName = path.basename(dbfPath, ".dbf");

  console.log(`🔎 Inspecting: ${shpName}\n---------------`);

  const source = await shapefile.open(shpPath, dbfPath);
  let file_data;
  const insertedIds = [];

  try {
    while (!(file_data = await source.read()).done) {
      const feature = file_data.value;

      // Convert geometry → WKT 4326
      const geomWKT = convertGeometryToWKT(feature.geometry);

      // Map dataset attributes
      const row = mapFeatureToDB(feature.properties, shpPath);

      // Attach geometry
      row.geom = geomWKT;

      // INSERT INTO DATABASE
      const id = await insertBuildingInstance(row);
      insertedIds.push(id);

      console.log("Inserted building_instance:", id);
    }
  } catch (error) {
    console.error("❌ Error during read:", error.message);
  }

  return insertedIds;
}
