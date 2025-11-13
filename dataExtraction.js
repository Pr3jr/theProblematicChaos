import * as shapefile from 'shapefile';
import path from 'path';

// Function to read a shapefile and return all building names
async function readBuildings(basePath) {
    const shpPath = basePath + ".shp";
    const dbfPath = basePath + ".dbf";

    console.log(`\n Inspecting: ${path.win32.basename(basePath)}\n--------------------------`);

    const buildings = [];

    try {
        const source = await shapefile.open(shpPath, dbfPath);

        let result;
        while (!(result = await source.read()).done) {
            const feature = result.value;
            buildings.push(feature.properties.BUILDING_N);
        }

        if (buildings.length === 0) {
            console.log("⚠️ No features found in this shapefile.");
        }

    } catch (e) {
        console.error("❌Error reading shapefile:", e.message);
    }

    return buildings;
}

async function main() {
    // Read both shapefiles
    const LOD_buildings = await readBuildings("./data/LOD2/LOD2_2019");
    const SD_buildings = await readBuildings("./data/SD_BLDG/SD_BLDG_2024");

    const setSdBldg = new Set(SD_buildings);
    const setLod2 = new Set(LOD_buildings);

    // Get only names that appear in BOTH datasets
    const matches = LOD_buildings.filter(name => setSdBldg.has(name) && name != null);

    // Build matched table
    const tableMatched = matches.map(name => ({
        LOD2_2019: name,
        SD_BLDG_2024: name,
        Match: "✅"
    }));

       console.log("\n✅ Matched Buildings:\n");
    console.table(tableMatched);

    console.log("\n---------------------------------------------\n");

    //UNMATCHED
    const unmatchedLOD = LOD_buildings.filter(name => name && !setSdBldg.has(name));
    const unmatchedSD = SD_buildings.filter(name => name && !setLod2.has(name));

      const maxUnmatched = Math.max(unmatchedLOD.length, unmatchedSD.length);
    const unmatchedTable = Array.from({ length: maxUnmatched }, (_, i) => ({
        LOD2_Unmatched: unmatchedLOD[i] || "",
        SD_BLDG_Unmatched: unmatchedSD[i] || ""
    }));

    console.log("❌ Unmatched Buildings:\n");
    console.table(unmatchedTable);
    console.log(`\n------------------------------------------------\n`);

    // Determine the length of the longer array
    const maxLength = Math.max(LOD_buildings.length, SD_buildings.length);
 
    // Build side-by-side table of all buildings
    const tableData = Array.from({ length: maxLength }, (_, i) => ({
        LOD2_2019: LOD_buildings[i] || "",
        SD_BLDG_2024: SD_buildings[i] || ""
    }));
 
 

    console.log("🏢 All Buildings Side by Side:\n");
    console.table(tableData); 

    // Optional: summary counts
    console.log("\n---------------------------------------------\n");
    console.log(`Total buildings in LOD2_2019: ${LOD_buildings.length}`);
    console.log(`Total buildings in SD_BLDG_2024: ${SD_buildings.length}`);

}

// Run main
await main();
