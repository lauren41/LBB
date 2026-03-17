
# Lauren Bays Beauty - Management Instructions

### Fixing CORS for Image Uploads
If you encounter a CORS error when uploading images in the Admin Dashboard, run the following command in your terminal. 

**Try this first:**
```bash
gsutil cors set docs/storage-cors.json gs://studio-5852694511-23224.firebasestorage.app
```

**If that returns "Bucket not found", try the standard Firebase bucket name:**
```bash
gsutil cors set docs/storage-cors.json gs://studio-5852694511-23224.appspot.com
```

### Admin Dashboard
Access the management suite at `/admin`. From here, you can:
- Sync the database with clinical default data.
- Manage branding (Logo, Hero Image, Opacity, Alignment).
- Reorder services, providers, products, and gallery items using drag-and-drop.
