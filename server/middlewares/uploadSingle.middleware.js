

// const multer = require("multer");
// const cloudinary = require("../config/cloudinary");
// const { Readable } = require("stream");

// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// const uploadAny = upload.any();

// const uploadToCloudinary = (buffer, options = {}) => {
//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
//       if (error) return reject(error);
//       resolve(result);
//     });
//     const readable = Readable.from(buffer);
//     readable.pipe(stream);
//   });
// };

// module.exports = (req, res, next) => {
//   uploadAny(req, res, async (err) => {
//     if (err) {
//       console.error("Multer any upload error:", err);
//       return res.status(400).json({ success: false, message: "File upload error", error: err.message || err });
//     }

//     const files = req.files || [];
//     if (files.length === 0) {
//       return res.status(400).json({ success: false, message: "No file provided" });
//     }

//     const file = files[0];

//     try {
//       // ALWAYS use 'image' resource_type for better compatibility
//       let resource_type = "image";
//       let folder = "documents";
      
//       const mime = file.mimetype || "";
//       if (mime === "application/pdf") {
//         folder = "pdfs";
//         resource_type = "image"; // Force as image
//       } else if (mime.startsWith("image/")) {
//         folder = "images";
//       } else if (mime.startsWith("video/")) {
//         resource_type = "video";
//         folder = "videos";
//       } else {
//         folder = "documents";
//       }

//       const timestamp = Date.now();
//       const public_id = `${folder}_${timestamp}_${Math.random().toString(36).slice(2,8)}`;

//       const uploadOptions = {
//         resource_type,
//         folder,
//         public_id,
//         use_filename: true,
//         unique_filename: true,
//         type: "upload",
//         access_mode: "public",
//         // For PDFs - convert to image format
//         ...(mime === "application/pdf" && {
//           format: "png", // Convert PDF to PNG image
//           page: 1 // Convert only first page
//         })
//       };

//       const result = await uploadToCloudinary(file.buffer, uploadOptions);
      
//       // Use the secure_url directly - it will work for images
//       req.uploadedUrl = result.secure_url;
//       req.uploadedResourceType = result.resource_type;
//       req.uploadedFieldname = file.fieldname;

//       console.log('✅ Upload successful - PDF converted to image:', {
//         originalType: mime,
//         uploadedAs: result.resource_type,
//         url: result.secure_url
//       });

//       next();
//     } catch (uploadErr) {
//       console.error("Cloudinary upload error:", uploadErr);
//       return res.status(500).json({ success: false, message: "Cloudinary upload failed", error: uploadErr.message || uploadErr });
//     }
//   });
// };

// const multer = require("multer");
// const cloudinary = require("../config/cloudinary");
// const { Readable } = require("stream");

// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // Use upload.any() to accept any field name
// const uploadAny = upload.any();

// const uploadToCloudinary = (buffer, options = {}) => {
//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
//       if (error) return reject(error);
//       resolve(result);
//     });
//     const readable = Readable.from(buffer);
//     readable.pipe(stream);
//   });
// };

// module.exports = (req, res, next) => {
//   uploadAny(req, res, async (err) => {
//     if (err) {
//       console.error("Multer any upload error:", err);
//       return res.status(400).json({ success: false, message: "File upload error", error: err.message || err });
//     }

//     // req.files will be an array if any files uploaded
//     const files = req.files || [];
//     if (files.length === 0) {
//       return res.status(400).json({ success: false, message: "No file provided" });
//     }

//     // pick the first file (you can adapt to support multiple if needed)
//     const file = files[0];

//     try {
//       // Let Cloudinary automatically detect the resource type
//       let resource_type = "auto";
//       let folder = "documents";
      
//       // Set appropriate folder based on file type
//       const mime = file.mimetype || "";
//       if (mime === "application/pdf") {
//         folder = "pdfs";
//       } else if (mime.startsWith("image/")) {
//         folder = "images";
//       } else if (mime.startsWith("video/")) {
//         folder = "videos";
//       } else {
//         folder = "documents";
//       }

//       const timestamp = Date.now();
//       const public_id = `${folder}_${timestamp}_${Math.random().toString(36).slice(2,8)}`;

//       const uploadOptions = {
//         resource_type, // "auto" - Cloudinary will detect the type automatically
//         folder,
//         public_id,
//         use_filename: true,
//         unique_filename: true,
//         type: "upload",
//       };

//       const result = await uploadToCloudinary(file.buffer, uploadOptions);

//       console.log('result pdf ->', result)
      
//       // attach uploaded url to req.uploadedUrl
//       req.uploadedUrl = result.secure_url;
//       req.uploadedResourceType = result.resource_type;
      
//       // Also expose original field name so controller can know which form field was used (optional)
//       req.uploadedFieldname = file.fieldname;

//       next();
//     } catch (uploadErr) {
//       console.error("Cloudinary upload error:", uploadErr);
//       return res.status(500).json({ success: false, message: "Cloudinary upload failed", error: uploadErr.message || uploadErr });
//     }
//   });
// };


// const multer = require("multer");
// const cloudinary = require("../config/cloudinary");
// const { Readable } = require("stream");

// const storage = multer.memoryStorage();
// const upload = multer({ storage });
// const uploadAny = upload.any();

// const uploadToCloudinary = (buffer, options = {}) =>
//   new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
//       if (err) return reject(err);
//       resolve(result);
//     });
//     Readable.from(buffer).pipe(stream);
//   });

// module.exports = (req, res, next) => {
//   uploadAny(req, res, async (err) => {
//     if (err) {
//       return res.status(400).json({ success: false, message: "File upload error", error: err.message });
//     }

//     const file = (req.files || [])[0];
//     if (!file) return res.status(400).json({ success: false, message: "No file provided" });

//     try {
//       const mime = file.mimetype || "";
//       let resource_type = "raw";
//       let folder = "documents";

//       if (mime === "application/pdf") {
//         folder = "pdfs";
//         resource_type = "image";          // open inline
//       } else if (mime.startsWith("image/")) {
//         folder = "images";
//         resource_type = "image";
//       } else if (mime.startsWith("video/")) {
//         folder = "videos";
//         resource_type = "video";
//       }

//       const ts = Date.now();
//       const public_id = `${folder}_${ts}_${Math.random().toString(36).slice(2, 8)}`;

//       const opts = {
//         resource_type,
//         folder,
//         public_id: mime === "application/pdf" ? `${public_id}.pdf` : public_id,
//         use_filename: false,
//         unique_filename: true,
//         type: "upload"
//       };

//       const result = await uploadToCloudinary(file.buffer, opts);

//       req.uploadedUrl = result.secure_url;
//       req.uploadedResourceType = result.resource_type;
//       req.uploadedFieldname = file.fieldname;
//       req.uploadedOriginalName = file.originalname;

//       next();
//     } catch (e) {
//       return res.status(500).json({ success: false, message: "Cloudinary upload failed", error: e.message });
//     }
//   });
// };

/*  middleware/uploadSingleMiddleware.js  */
// const multer = require("multer");
// const cloudinary = require("../config/cloudinary");
// const { Readable } = require("stream");

// const uploadAny = multer({ storage: multer.memoryStorage() }).any();

// const streamUpload = (buffer, options) =>
//   new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(options, (err, res) =>
//       err ? reject(err) : resolve(res)
//     );
//     Readable.from(buffer).pipe(stream);
//   });

// module.exports = async (req, res, next) => {
//   uploadAny(req, res, async (err) => {
//     if (err) return res.status(400).json({ success: false, message: "Multer error", error: err.message });

//     const file = (req.files || [])[0];
//     if (!file) return res.status(400).json({ success: false, message: "No file provided" });

//     try {
//       const mime = file.mimetype || "";
//       let resource_type = "raw";
//       let folder = "documents";

//       if (mime === "application/pdf") {
//         folder = "pdfs";
//         resource_type = "image";          // inline
//       } else if (mime.startsWith("image/")) {
//         folder = "images";
//         resource_type = "image";
//       } else if (mime.startsWith("video/")) {
//         folder = "videos";
//         resource_type = "video";
//       }

//       const public_id = `${folder}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

//       const options = {
//         resource_type,
//         folder,
//         public_id: mime === "application/pdf" ? `${public_id}.pdf` : public_id,
//         use_filename: false,
//         unique_filename: true,
//         type: "upload"
//       };

//       const result = await streamUpload(file.buffer, options);

//       req.uploadedUrl = result.secure_url;
//       req.uploadedResourceType = result.resource_type;
//       req.uploadedFieldname = file.fieldname;
//       req.uploadedOriginalName = file.originalname;
//       next();
//     } catch (e) {
//       return res.status(500).json({ success: false, message: "Cloudinary upload failed", error: e.message });
//     }
//   });
// };

// const multer = require("multer");
// const cloudinary = require("../config/cloudinary");
// const { Readable } = require("stream");

// const storage = multer.memoryStorage();
// const upload = multer({ storage });
// const uploadAny = upload.any();

// const uploadToCloudinary = (buffer, options = {}) => {
//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
//       if (error) return reject(error);
//       resolve(result);
//     });

//     const readable = Readable.from(buffer);
//     readable.pipe(stream);
//   });
// };

// module.exports = (req, res, next) => {
//   uploadAny(req, res, async (err) => {
//     if (err) {
//       console.error("Multer any upload error:", err);
//       return res.status(400).json({
//         success: false,
//         message: "File upload error",
//         error: err.message || err,
//       });
//     }

//     const files = req.files || [];
//     if (files.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "No file provided",
//       });
//     }

//     const file = files[0];
//     const mime = file.mimetype || "";

//     try {
//       let resource_type = "image"; // default for image & pdf
//       let folder = "documents";

//       if (mime.startsWith("image/")) {
//         folder = "images";
//         resource_type = "image";
//       } else if (mime.startsWith("video/")) {
//         folder = "videos";
//         resource_type = "video";
//       } else if (mime === "application/pdf") {
//         // 👇 treat PDF as image, not raw
//         folder = "pdfs";
//         resource_type = "image";
//       } else {
//         // other docs: treat as raw (docx, txt, etc.)
//         folder = "documents";
//         resource_type = "raw";
//       }

//       const timestamp = Date.now();
//       const public_id = `${folder}_${timestamp}_${Math.random()
//         .toString(36)
//         .slice(2, 8)}`;

//       const uploadOptions = {
//         resource_type,  // "image" | "video" | "raw"
//         folder,
//         public_id,
//         type: "upload",
//         use_filename: false,
//         unique_filename: true,
//         // ❌ no flags: "attachment"
//         // ❌ no manual .pdf extension
//         // let Cloudinary handle format & content-type
//       };

//       const result = await uploadToCloudinary(file.buffer, uploadOptions);

//       console.log('RESULT ------> ',result)

//       console.log("Cloudinary upload result:", {
//         url: result.secure_url,
//         resource_type: result.resource_type,
//         format: result.format,
//         public_id: result.public_id,
//       });

//       req.uploadedUrl = result.secure_url;
//       req.uploadedResourceType = result.resource_type;
//       req.uploadedFieldname = file.fieldname;
//       req.uploadedOriginalName = file.originalname;

//       next();
//     } catch (uploadErr) {
//       console.error("Cloudinary upload error:", uploadErr);
//       return res.status(500).json({
//         success: false,
//         message: "Cloudinary upload failed",
//         error: uploadErr.message || uploadErr,
//       });
//     }
//   });
// };

/* middleware/uploadSingleMiddleware.js */
const multer  = require("multer");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");

const uploadAny = multer({ storage: multer.memoryStorage() }).any();

const streamUpload = (buffer, options) =>
  new Promise((resolve, reject) => {
    const cldStream = cloudinary.uploader.upload_stream(options, (err, res) =>
      err ? reject(err) : resolve(res)
    );
    Readable.from(buffer).pipe(cldStream);
  });

module.exports = async (req, res, next) => {
  uploadAny(req, res, async (err) => {
    if (err) return res.status(400).json({ success: false, message: "Multer error", error: err.message });

    const file = (req.files || [])[0];
    if (!file) return res.status(400).json({ success: false, message: "No file provided" });

    try {
      const mime = file.mimetype || "";
      let resource_type = "image";
      let folder   = "images";

      if (mime === "application/pdf") folder = "pdfs";          // public folder
      else if (mime.startsWith("video/")) folder = "videos";

      const public_id = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      const result = await streamUpload(file.buffer, {
        resource_type: "image",   // PDF → image (inline)
        folder,
        public_id,
        type: "upload",           // <-- public (not authenticated)
        access_mode: "public",    // explicit, optional
        use_filename: false,
        unique_filename: true
      });

      /* ----  this is your exact URL  ---- */
      console.log("PDF URL:", result.secure_url);
      /* ----------------------------------- */

      req.uploadedUrl          = result.secure_url;
      req.uploadedResourceType = result.resource_type;
      req.uploadedFieldname    = file.fieldname;
      req.uploadedOriginalName = file.originalname;

      next();
    } catch (e) {
      return res.status(500).json({ success: false, message: "Cloudinary upload failed", error: e.message });
    }
  });
};