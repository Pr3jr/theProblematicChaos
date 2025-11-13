import * as shapefile from "shapefile";
import path from "path";

async function inspectShapefile(basePath) {
    const shpPath = basePath + ".shp";
    const dbfPath = basePath + ".dbf";
  /*   console.log(basePath);
    console.log(shpPath); */
    console.log(`\n Inspecting: ${path.win32.basename(basePath)}\n--------------------------`);

    try {
        const source = await shapefile.open(shpPath, dbfPath);
        const first = await source.read();

        if (first.done) {
            console.log("⚠️ No features found in this shapefile.");
            return;
        }
        const feature = first.value;
        const keys = Object.keys(feature.properties);

        console.log("Attribute fields:", keys);
        console.log("\n📊 Sample Record:", feature.properties, "\n");
        //console.log("🏢 Polygon:", feature.geometry.coordinates);
       
        console.log("<--------------------Polygon Data----------------------------->");
        console.log(`📍Coordinates:\n`);
        for (let i = 0; i < feature.geometry.coordinates.length; i++) {
            for (let j = 0; j < feature.geometry.coordinates[i].length; j++) {
                console.log(`(${feature.geometry.coordinates[i][j][0]}, ${feature.geometry.coordinates[i][j][1]})`);
            }
        }

    } catch (e) {
        console.error("❌Error reading shapefile:", e.message);
    }
}

await inspectShapefile("./data/AOI/AOI_Rochor");
await inspectShapefile("./data/LOD2/LOD2_2019");
await inspectShapefile("./data/SD_BLDG/SD_BLDG_2024");
//await inspectShapefile("./workingCopy/Workingcopy_2024");