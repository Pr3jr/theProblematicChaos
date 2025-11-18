import path from "path";

export function getDatasetType(shpPath) {
  const name = path.basename(shpPath).toLowerCase();

  if (name.includes("lod2")) return "LOD2";
  if (name.includes("sd_bldg")) return "SD_BLDG";
  if (name.includes("aoi")) return "AOI";

  return "UNKNOWN";
}

function mapLOD2(props) {
  return {
    postal_code: props.POSTAL_COD || null,
    building_name: props.BUILDING_N || null,
    road_name: props.ROAD_NAME || null,
    house_blk: props.HOUSE_BLK_ || null,
    data_type: props.DATA_TYPE_ || "LOD2",
    shape_length: props.Shape_Leng || null,
    shape_area: props.Shape_Area || null,
    height_m: props.height_m || null,
    storeys_ab: props.storeys_ab || null,
    date: props.date ? new Date(props.date) : null,
    gml_id: props.gml_id || null,
    checksum: null,
    metadata: props,
  };
}

function mapSDBLDG(props) {
  return {
    postal_code: props.POSTAL_COD || null,
    building_name: props.BUILDING_N || null,
    road_name: props.ROAD_NAME || null,
    house_blk: props.HOUSE_BLK_ || null,
    data_type: props.ADDRESS_TY || props.DATA_TYPE_ || "SD_BLDG",
    shape_length: props.SHAPE_Leng || null,
    shape_area: props.SHAPE_Area || null,
    height_m: null,
    storeys_ab: null,
    date: props.LAST_UPD_D ? new Date(props.LAST_UPD_D) : null,
    gml_id: null,
    checksum: props.INC_CRC || null,
    metadata: props,
  };
}

function mapAOI(props) {
  return {
    postal_code: null,
    building_name: null,
    road_name: null,
    house_blk: null,
    data_type: "AOI",
    shape_length: null,
    shape_area: null,
    height_m: null,
    storeys_ab: null,
    date: null,
    gml_id: null,
    checksum: null,
    metadata: props,
  };
}

export function mapFeatureToDB(props, shpPath) {
  const type = getDatasetType(shpPath);

  if (type === "LOD2") return mapLOD2(props);
  if (type === "SD_BLDG") return mapSDBLDG(props);
  if (type === "AOI") return mapAOI(props);

  return {
    postal_code: null,
    building_name: null,
    road_name: null,
    house_blk: null,
    data_type: "UNKNOWN",
    shape_length: null,
    shape_area: null,
    height_m: null,
    storeys_ab: null,
    date: null,
    gml_id: null,
    checksum: null,
    metadata: props,
  };
}
