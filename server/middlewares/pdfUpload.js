// import multer from 'multer';
// import path, { join, dirname } from 'path';
// import { fileURLToPath } from 'url';
// // :white_tick: Fix __dirname for ESM
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);



// // :white_tick: Path: go up from middleware → src → uploads
// const uploadsPath = join(__dirname, 'uploads');  // => /src/uploads
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadsPath);
//   },
//   filename: (req, file, cb) => {
//     const uniqueName = `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`;
//     cb(null, uniqueName);
//   },
// });
// const fileFilter = (req, file, cb) => {
//   console.log('in the multer file upload');
//   const allowedTypes = /jpeg|jpg|png|pdf/;
//   const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mime = allowedTypes.test(file.mimetype.toLowerCase());
//   if (ext && mime) {
//     cb(null, true);
//   } else {
//     cb(new Error('Only JPG, JPEG, PNG, and PDF files are allowed'));
//   }
// };
// const upload = multer({
//   storage,
//   fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024,
//     files: 10,
//   },
// });
// export default upload;


// middleware/pdfUpload.js
// import multer from 'multer';
// import path, { join, dirname } from 'path';
// import { fileURLToPath } from 'url';
// import fs from 'fs';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// const uploadsPath = join(__dirname, 'uploads');

// // Create uploads directory if it doesn't exist
// if (!fs.existsSync(uploadsPath)) {
//   fs.mkdirSync(uploadsPath, { recursive: true });
//   console.log('Uploads directory created:', uploadsPath);
// }

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadsPath);
//   },
//   filename: (req, file, cb) => {
//     const uniqueName = `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`;
//     cb(null, uniqueName);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   console.log('Processing PDF file:', file.originalname);
  
//   const allowedTypes = /pdf/;
//   const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mime = allowedTypes.test(file.mimetype.toLowerCase());
  
//   if (ext && mime) {
//     cb(null, true);
//   } else {
//     cb(new Error(`Only PDF files are allowed. ${file.originalname} is not a PDF file.`));
//   }
// };

// export const upload = multer({
//   storage,
//   fileFilter,
//   limits: {
//     fileSize: 10 * 1024 * 1024,
//   },
// });

// export const pdfUpload = upload.fields([
//   { name: 'pdf', maxCount: 5 }
// ]);

// export default upload;

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// __dirname works in CJS (no need for import.meta.url)
const uploadsPath = path.join(__dirname, "uploads");

// Create uploads directory if it doesn't exist
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log("Uploads directory created:", uploadsPath);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsPath);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      `${file.fieldname}-${Date.now()}` + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  console.log("Processing PDF:", file.originalname);

  const isPdf =
    path.extname(file.originalname).toLowerCase() === ".pdf" &&
    file.mimetype === "application/pdf";

  if (isPdf) cb(null, true);
  else cb(new Error("Only PDF files are allowed."));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
});

const pdfUpload = upload.fields([{ name: "pdf", maxCount: 5 }]);

module.exports = {
  upload,
  pdfUpload,
};
