-- Create storage bucket for payment receipts (only if it doesn't exist)
INSERT INTO storage.buckets (id, name, public)
VALUES ('payment-receipts', 'payment-receipts', true)
ON CONFLICT (id) DO NOTHING;

-- Set up RLS policies for the payment-receipts bucket
-- Allow authenticated users to upload files
DROP POLICY IF EXISTS "Users can upload payment receipts" ON storage.objects;
CREATE POLICY "Users can upload payment receipts" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'payment-receipts'
  AND auth.role() = 'authenticated'
);

-- Allow users to view their own uploaded files
DROP POLICY IF EXISTS "Users can view payment receipts" ON storage.objects;
CREATE POLICY "Users can view payment receipts" ON storage.objects
FOR SELECT USING (
  bucket_id = 'payment-receipts'
  AND (auth.uid()::text = (storage.foldername(name))[1] OR auth.role() = 'service_role')
);

-- Allow admins to view all payment receipts
DROP POLICY IF EXISTS "Admins can view all payment receipts" ON storage.objects;
CREATE POLICY "Admins can view all payment receipts" ON storage.objects
FOR SELECT USING (
  bucket_id = 'payment-receipts'
  AND auth.role() = 'service_role'
);

-- Allow users to delete their own files (optional)
DROP POLICY IF EXISTS "Users can delete their own payment receipts" ON storage.objects;
CREATE POLICY "Users can delete their own payment receipts" ON storage.objects
FOR DELETE USING (
  bucket_id = 'payment-receipts'
  AND auth.uid()::text = (storage.foldername(name))[1]
);