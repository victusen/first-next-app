import { list, get } from '@vercel/blob';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import dotenv from 'dotenv';

dotenv.config();

const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

async function migrate() {
  console.log("🚀 Starting migration...");

  let cursor = undefined;
  let totalFiles = 0;

  while (true) {
    const response = await list({ cursor });
    const blobs = response.blobs;
    cursor = response.cursor;

    // This is like forEach — going through each file
    for (const blob of blobs) {
      console.log(`Uploading: ${blob.pathname}`);

      const file = await get(blob.url);           // Download from Vercel Blob

      await s3.send(new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME,
        Key: blob.pathname,
        Body: file.blob,
        ContentType: file.blob.type,
      }));

      totalFiles++;
    }

    if (!cursor) break;   // Stop when no more files
  }

  console.log(`✅ Migration completed! ${totalFiles} files moved successfully.`);
}

migrate().catch(err => console.error("Error:", err));