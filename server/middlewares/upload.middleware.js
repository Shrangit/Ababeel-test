// const multer = require("multer");
// const cloudinary = require("../config/cloudinary");
// const { Readable } = require("stream");

// // Multer memory storage
// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// /**
//  * Middleware: Upload multiple fields (image and video) to Cloudinary
//  */
// const cloudinaryUpload = (fields) => {
//   const multiUpload = upload.fields(fields);

//   return async (req, res, next) => {
//     multiUpload(req, res, async (err) => {
//       if (err) {
//         console.error("Multer error:", err);
//         return res
//           .status(400)
//           .json({ success: false, message: "File upload error", error: err });
//       }

//       const uploadToCloudinary = async (
//         fileBuffer,
//         folder,
//         resourceType = "auto"
//       ) => {
//         const bufferStream = Readable.from(fileBuffer);
//         return new Promise((resolve, reject) => {
//           const stream = cloudinary.uploader.upload_stream(
//             { folder, resource_type: resourceType },
//             (error, result) => {
//               if (result) resolve(result);
//               else reject(error);
//             }
//           );
//           bufferStream.pipe(stream);
//         });
//       };

//       try {
//         if (req.files?.image?.[0]) {
//           const imageResult = await uploadToCloudinary(
//             req.files.image[0].buffer,
//             "image",
//             "image"
//           );
//           req.image = imageResult.secure_url;
//         }

//         if (req.files?.video?.[0]) {
//           const videoResult = await uploadToCloudinary(
//             req.files.video[0].buffer,
//             "video",
//             "video"
//           );
//           req.video = videoResult.secure_url;
//         }

//         // Multiple PDFs upload
//         if (req.files?.pdf?.length > 0) {
//           const pdfResults = await Promise.all(
//             req.files.pdf.map(
//               (pdfFile) => uploadToCloudinary(pdfFile.buffer, "pdfs", "raw") // resource_type: 'raw' for PDFs
//             )
//           );
//           req.pdfs = pdfResults.map((result) => result.secure_url);
//         }

//         next();
//       } catch (error) {
//         console.error("Cloudinary upload error:", error);
//         return res.status(500).json({
//           success: false,
//           message: "Cloudinary upload error",
//           error: {
//             message: error.message,
//             name: error.name,
//             http_code: error.http_code || 500,
//           },
//         });
//       }
//     });
//   };
// };

// module.exports = cloudinaryUpload;

// middleware/cloudinary.js
// middleware/cloudinary.js
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");

const storage = multer.memoryStorage();
const upload = multer({ storage });

const cloudinaryUpload = (fields) => {
  const multiUpload = upload.fields(fields);

  return async (req, res, next) => {
    multiUpload(req, res, async (err) => {
      if (err) {
        console.error("Multer error:", err);
        return res.status(400).json({ 
          success: false, 
          message: "File upload error", 
          error: err 
        });
      }

      // Special function for PDF uploads - FIXED VERSION
      const uploadPDFToCloudinary = async (fileBuffer, originalName) => {
        return new Promise((resolve, reject) => {
          const timestamp = Date.now();
          const randomString = Math.random().toString(36).substring(2, 8);
          const filename = `pdf_${timestamp}_${randomString}`;
          
          // Use upload_stream with raw resource_type
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              resource_type: 'auto', // CRITICAL: Use 'raw' for PDFs
              folder: "pdfs",
              public_id: filename,
              type: 'upload',
              access_mode: 'public'
            },
            (error, result) => {
              if (error) {
                console.error('Cloudinary PDF upload error:', error);
                reject(error);
              } else {
                console.log('PDF upload successful:', {
                  url: result.secure_url,
                  resource_type: result.resource_type,
                  format: result.format
                });
                resolve(result);
              }
            }
          );
          
          // Pipe the buffer to Cloudinary
          const bufferStream = Readable.from(fileBuffer);
          bufferStream.pipe(uploadStream);
        });
      };

      // Upload image
      const uploadImageToCloudinary = async (fileBuffer, originalName) => {
        return new Promise((resolve, reject) => {
          const bufferStream = Readable.from(fileBuffer);
          const timestamp = Date.now();
          const filename = `img_${timestamp}`;
          
          const uploadStream = cloudinary.uploader.upload_stream(
            { 
              folder: "images",
              resource_type: "image",
              public_id: filename,
              type: 'upload'
            },
            (error, result) => {
              if (result) resolve(result);
              else reject(error);
            }
          );
          
          bufferStream.pipe(uploadStream);
        });
      };

      // Upload video
      const uploadVideoToCloudinary = async (fileBuffer, originalName) => {
        return new Promise((resolve, reject) => {
          const bufferStream = Readable.from(fileBuffer);
          const timestamp = Date.now();
          const filename = `video_${timestamp}`;
          
          const uploadStream = cloudinary.uploader.upload_stream(
            { 
              folder: "videos",
              resource_type: "video",
              public_id: filename,
              type: 'upload'
            },
            (error, result) => {
              if (result) resolve(result);
              else reject(error);
            }
          );
          
          bufferStream.pipe(uploadStream);
        });
      };

      try {
        // Upload image
        if (req.files?.image?.[0]) {
          const imageResult = await uploadImageToCloudinary(
            req.files.image[0].buffer,
            req.files.image[0].originalname
          );
          req.image = imageResult.secure_url;
        }

        // Upload video
        if (req.files?.video?.[0]) {
          const videoResult = await uploadVideoToCloudinary(
            req.files.video[0].buffer,
            req.files.video[0].originalname
          );
          req.video = videoResult.secure_url;
        }

        // Upload PDFs - USING THE FIXED PDF FUNCTION
        if (req.files?.pdf?.length > 0) {
          console.log(`Uploading ${req.files.pdf.length} PDF files...`);
          
          const pdfResults = await Promise.all(
            req.files.pdf.map((pdfFile) => 
              uploadPDFToCloudinary(pdfFile.buffer, pdfFile.originalname)
            )
          );
          
          req.pdfs = pdfResults.map((result) => result.secure_url);
          
          console.log('PDF URLs generated:', req.pdfs);
        }

        next();
      } catch (error) {
        console.error("Cloudinary upload error:", error);
        return res.status(500).json({
          success: false,
          message: "Cloudinary upload error",
          error: error.message,
        });
      }
    });
  };
};

module.exports = cloudinaryUpload;