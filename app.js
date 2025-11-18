import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

import { inspectUploadedShapefile } from "./xtractor/shapeFileReader.js";

const app = express();
const PORT = 3000;

// Ensure uploads directory exists
if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads");
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== ".shp" && ext !== ".dbf") {
      return cb(new Error("Only .shp and .dbf files are allowed!"));
    }
    cb(null, true);
  },
});

// Upload route
app.post(
  "/upload",
  upload.fields([
    { name: "shp", maxCount: 1 },
    { name: "dbf", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      if (!req.files || !req.files.shp || !req.files.dbf) {
        return res.status(400).json({
          error: "Both .shp and .dbf files are required.",
        });
      }

      const shpFile = req.files.shp[0].path;
      const dbfFile = req.files.dbf[0].path;

      console.log("Uploaded SHP:", shpFile);
      console.log("Uploaded DBF:", dbfFile);

      const result = await inspectUploadedShapefile(shpFile, dbfFile);

      return res.json({
        message: "Shapefile processed successfully!",
        inserted: result,
      });
    } catch (error) {
      console.error("❌ Error:", error.message);
      return res.status(500).json({ error: error.message });
    }
  }
);

app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
