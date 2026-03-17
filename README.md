
# Lauren Bays Beauty - Management Instructions

### Fixing CORS for Image Uploads
If you encounter a CORS error when uploading images, you must set the CORS policy on your Firebase Storage bucket. 

**1. Identify your bucket name:**
Run this command in your terminal to see your actual bucket name:
```bash
gsutil ls
```
*(It usually looks like gs://your-project-id.firebasestorage.app)*

**2. Apply the CORS policy:**
Use the bucket name from the list above:
```bash
gsutil cors set docs/storage-cors.json gs://YOUR_BUCKET_NAME_HERE
```

### Fixing Permission Errors (Unauthorized)
The `storage.rules` file is now included in your project. These rules ensure that only authorized administrators can upload clinical images. Ensure you are signed into the admin dashboard at `/admin` before attempting to upload.

### Admin Dashboard
Access the management suite at `/admin`. From here, you can:
- **Sync Database:** Populate clinical defaults (Services, Products, Providers).
- **Manage Branding:** Logo, Hero Image, Opacity, and Alignment.
- **Content Ordering:** Drag-and-drop to reorder items across the site.
- **Hero Image:** Set to "None" to show the background color instead.

### Branding Note
The Logo is configured to display your practice name (e.g., "Lauren Bays") on the second line and "Beauty" exclusively on the third line for a clean, clinical aesthetic.
