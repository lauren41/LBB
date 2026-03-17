
# Lauren Bays Beauty - Management Instructions

### Fixing CORS for Image Uploads
If you encounter a CORS error when uploading images, you must set the CORS policy on your Firebase Storage bucket. 

**1. Create a Bucket (If you haven't yet):**
If you see a message saying your region "does not support no-cost Storage buckets", or encounter an "Unknown Error" in the console, try the following:
- Use an **Incognito Window** to access the console.
- If prompted for a location, try a different region (e.g., `us-east1` or `nam5`).
- Go to the [Firebase Console](https://console.firebase.google.com/), select your project, and go to **Storage**.
- Click **Get Started** or **Add Bucket** to create your storage instance.

**2. Find your bucket name:**
Once created, run this command in your terminal to see your actual bucket name:
```bash
gsutil ls
```

**3. Apply the CORS policy:**
Use the bucket name from the list above (it usually starts with `gs://`):
```bash
gsutil cors set docs/storage-cors.json gs://YOUR_BUCKET_NAME_HERE
```
*(Example: gsutil cors set docs/storage-cors.json gs://studio-5852694511-23224.firebasestorage.app)*

### Admin Dashboard
Access the management suite at `/admin`. From here, you can:
- Sync the database with clinical default data.
- Manage branding (Logo, Hero Image, Opacity, Alignment).
- Reorder services, providers, products, and gallery items using drag-and-drop.
- Set the Hero Image to "None" to show the background color instead.
