import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.ClOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY || process.env.API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET || process.env.API_SECRET,
  secure: true,
});

export default cloudinary;

export async function uploadImage(file: File, folder = "niagara-custom") {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const isVideo = (file.type || "").startsWith("video/");
  const dataUri = `data:${file.type || (isVideo ? "video/mp4" : "image/jpeg")};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: isVideo ? "video" : "image",
    overwrite: false,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width || 0,
    height: result.height || 0,
  };
}

export async function destroyImage(publicId?: string | null, resourceType: "image" | "video" = "image") {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    console.error("Cloudinary destroy failed", error);
  }
}
