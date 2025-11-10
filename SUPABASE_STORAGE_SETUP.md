# Supabase Storage Setup for Payment Receipts

This guide explains how to set up Supabase Storage for handling payment receipt uploads in the Techverse 2026 registration system.

## Prerequisites

- Supabase project already configured
- Database tables set up
- Environment variables configured

## Storage Bucket Setup

### 1. Create Storage Bucket

1. Go to your Supabase Dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **Create bucket**
4. Set bucket name: `payment-receipts`
5. Check **Public bucket** (so files can be accessed via public URLs)
6. Click **Create bucket**

### 2. Configure Bucket Policies

After creating the bucket, you need to set up Row Level Security (RLS) policies. You can either:

#### Option A: Run SQL Script (Recommended)

Run the provided `supabase-storage-setup.sql` file in your Supabase SQL Editor:

```sql
-- Copy and paste the contents of supabase-storage-setup.sql
```

**Note**: The script is now idempotent - it can be run multiple times safely. It will:
- Create the bucket if it doesn't exist (or do nothing if it already exists)
- Drop and recreate policies to ensure they're up to date

#### Option B: Manual Setup via Dashboard

1. In your Supabase Dashboard, go to **Storage** → **payment-receipts** bucket
2. Go to **Policies** tab
3. Create the following policies:

**Policy 1: Allow authenticated users to upload**
- **Name**: `Users can upload payment receipts`
- **Allowed operation**: INSERT
- **Policy definition**:
  ```sql
  bucket_id = 'payment-receipts' AND auth.role() = 'authenticated'
  ```

**Policy 2: Allow users to view files**
- **Name**: `Users can view payment receipts`
- **Allowed operation**: SELECT
- **Policy definition**:
  ```sql
  bucket_id = 'payment-receipts' AND (auth.uid()::text = (storage.foldername(name))[1] OR auth.role() = 'service_role')
  ```

**Policy 3: Allow admins to view all files**
- **Name**: `Admins can view all payment receipts`
- **Allowed operation**: SELECT
- **Policy definition**:
  ```sql
  bucket_id = 'payment-receipts' AND auth.role() = 'service_role'
  ```

**Policy 4: Allow users to delete their own files**
- **Name**: `Users can delete their own payment receipts`
- **Allowed operation**: DELETE
- **Policy definition**:
  ```sql
  bucket_id = 'payment-receipts' AND auth.uid()::text = (storage.foldername(name))[1]
  ```

### 3. Alternative: Local Development Setup

If you're using local Supabase development:

1. Start your local Supabase services:
   ```bash
   supabase start
   ```

2. Run the SQL setup script:
   ```bash
   supabase db reset
   ```

   Or apply the SQL file directly:
   ```bash
   supabase db push
   ```

## Testing the Setup

After setting up the storage bucket, test it by visiting:

```
http://localhost:3000/api/storage/test
```

This should return a success response if everything is configured correctly.

## File Upload Process

The registration form now:

1. Validates file type (JPEG, PNG, GIF, WebP only)
2. Validates file size (5MB maximum)
3. Uploads to `payment-receipts` bucket in Supabase Storage
4. Stores the public URL in the `payment_proof_url` field of registrations
5. Continues with registration even if upload fails (optional field)

## File Naming Convention

Uploaded files are named using this pattern:
```
payment-receipt-{timestamp}-{random}.{extension}
```

Example: `payment-receipt-1731177600000-abc123def.jpg`

## Security Considerations

- Files are stored in a public bucket for easy access
- RLS policies ensure users can only see their own uploads
- Admins can view all uploaded receipts
- File validation prevents malicious uploads

## Troubleshooting

### Upload fails with "Bucket does not exist"
- Make sure you created the `payment-receipts` bucket in Supabase Storage
- Check that the bucket name matches exactly

### Upload fails with permission error
- Verify RLS policies are set up correctly
- Ensure the user is authenticated before uploading

### Files not accessible
- Check that the bucket is set to public
- Verify the public URL generation is working

## Migration from Cloudinary

If you were previously using Cloudinary:

1. ✅ Removed Cloudinary environment variables
2. ✅ Updated upload function to use Supabase Storage
3. ✅ Made payment proof upload optional
4. ✅ Updated API test endpoint

The system now uses Supabase Storage exclusively for file uploads.