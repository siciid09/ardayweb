// lib/upload.ts
// File uploads go to Cloudflare R2 (same bucket as the app, served from
// NEXT_PUBLIC_FILES_BASE_URL / files.guriup.com). The Cloud Function
// "getR2UploadUrl" checks the admin role and returns a short-lived upload link.
import { callFunction } from "@/lib/functions";

export type R2Folder = "images" | "pdf" | "videos" | "files";

/** Picks the R2 folder from the file type. */
export function folderFor(contentType: string): R2Folder {
  if (contentType.startsWith("image/")) return "images";
  if (contentType === "application/pdf") return "pdf";
  if (contentType.startsWith("video/")) return "videos";
  return "files";
}

/**
 * Uploads a File/Blob to R2 and returns its public URL.
 * Only admins can upload (checked on the server).
 */
export async function uploadFile(file: Blob, fileName?: string, folder?: R2Folder): Promise<string> {
  const contentType = file.type || "application/octet-stream";
  const name = fileName || (file instanceof File ? file.name : "file");
  const { uploadUrl, publicUrl } = await callFunction<
    { fileName: string; contentType: string; folder: R2Folder },
    { uploadUrl: string; publicUrl: string; key: string }
  >("getR2UploadUrl", { fileName: name, contentType, folder: folder || folderFor(contentType) });

  const res = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: file,
  });
  if (!res.ok) throw new Error(`Upload failed (${res.status}). Please try again.`);
  return publicUrl;
}
