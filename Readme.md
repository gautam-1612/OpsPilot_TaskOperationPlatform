docker compose up -d  

-- to run docker-compose.yml in detached mode

Detached mode means running a container in the background, without keeping your terminal attached to its output.

=== userRole
gautambhushan5@gmail.com
abcdef - password

=== adminRole
john@gmail.com
abcdef


CLOUDINARY ==========

1.Pick the file and send multipart/form-data:
   A user or admin selects an image file (for example, in an <input type="file" name="image" /> or Postman/curl form field named image) and submits a POST request to /api/admin/banners with Content-Type: multipart/form-data and an auth token.

2.Run auth, admin, and Multer middleware:
  Express runs authenticate and requireAdmin first. Next, uploadSingleBannerImage (multer(...).single("image")) checks the size limit (10MB) and fileFilter (mimetype). If valid, Multer puts the file bytes in RAM as req.file.buffer and calls next().

3.Validate req.file in the route handler:
  Inside router.post("/"), check that req.file exists (for example, if no file was sent). Pass req.file.buffer and any extra fields (such as req.body.title or options) into createAdminBannerService(...).

4.Upload the Buffer to Cloudinary:
  Inside createAdminBannerService, call uploadBannerImageToCloudinary(buffer, { folder: "banners" }). It configures Cloudinary, opens cloudinary.uploader.upload_stream(...) wrapped in a Promise, calls uploadStream.end(buffer) once, and waits for Cloudinary to finish processing the image.

5.Receive Cloudinary's upload result:
  When upload succeeds, Cloudinary passes result to the stream callback. Key fields you use:secure_url: https:// CDN URL for displaying the image.public_id: Cloudinary asset ID (such as banners/abc123) used later to replace or delete the image (cloudinary.uploader.destroy).Extra metadata Cloudinary also returns: width, height, format, bytes, version, and asset_id.
  
6.Save the banner record in your database:
  Insert a new banner row/document in your database storing the fields your app needs—typically imageUrl: secure_url, publicId: public_id, plus business fields like title, linkUrl, isActive, or createdBy. Store publicId alongside imageUrl so you can delete the old Cloudinary file if the banner is updated or removed.
  
7.Return HTTP 201 JSON to the client:
  Send back the created record with status 201 Created:JSON{
  "success": true,
  "data": {
    "banner": {
      "id": "bnr_123",
      "imageUrl": "https://res.cloudinary.com/.../banners/abc123.jpg",
      "publicId": "banners/abc123"
    }
  }
}