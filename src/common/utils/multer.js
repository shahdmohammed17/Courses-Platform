import multer from "multer";
import path from "path";
import fs from "fs";

const ensureDir = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

ensureDir("uploads/videos");
ensureDir("uploads/pdfs");
ensureDir("uploads/images");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith("video/")) {
      cb(null, "uploads/videos");
    } else if (file.mimetype === "application/pdf") {
      cb(null, "uploads/pdfs");
    } else if (file.mimetype.startsWith("image/")) {
      cb(null, "uploads/images");
    } else {
      cb(new Error("Invalid file type"), false);
    }
  },

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedVideos = [
    "video/mp4",
    "video/webm",
    "video/x-matroska",
  ];

  const allowedPdfs = ["application/pdf"];
  const allowedImages = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
  ];

  if (
    allowedVideos.includes(file.mimetype) ||
    allowedPdfs.includes(file.mimetype) ||
    allowedImages.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only video, pdf, or image files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 500 * 1024 * 1024,
  },
});

export default upload;