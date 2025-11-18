import prisma from "../prisma.js";
import crypto from "crypto";

export async function insertBuildingInstance(row) {
  // Generate a UUID in the application so the DB `instance_id` is never null
  const uuid = crypto.randomUUID();

  const created = await prisma.$queryRawUnsafe(
    `
    INSERT INTO building_instance (
      instance_id,
      postal_code,
      building_name,
      road_name,
      house_blk,
      data_type,
      shape_length,
      shape_area,
      height_m,
      storeys_ab,
      date,
      gml_id,
      checksum,
      is_address_validated,
      metadata,
      status_id,
      matched
    )
    VALUES (
      $1::uuid, $2,$3,$4,$5,$6,
      $7,$8,$9,$10,$11,
      $12,$13,$14,$15,$16,$17
    )
    RETURNING instance_id
    `,
    uuid,
    row.postal_code,
    row.building_name,
    row.road_name,
    row.house_blk,
    row.data_type,
    row.shape_length,
    row.shape_area,
    row.height_m,
    row.storeys_ab,
    row.date,
    row.gml_id,
    row.checksum,
    row.is_address_validated || false,
    row.metadata,
    row.status_id || null,
    row.matched || false
  );

  const id = created[0].instance_id || uuid;

  await prisma.$executeRawUnsafe(
    `
    UPDATE building_instance
    SET geom = ST_GeomFromText($1, 4326)
    WHERE instance_id = $2::uuid
    `,
    row.geom,
    id
  );

  return id;
}
