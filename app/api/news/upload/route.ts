
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    // Check logged-in user
    const user = await getSessionUser();

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "No file was uploaded.",
        },
        { status: 400 }
      );
    }

    // Allowed image and video types
    const allowedImageTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    const allowedVideoTypes = [
      "video/mp4",
      "video/webm",
      "video/ogg",
      "video/quicktime",
    ];

    const isImage = allowedImageTypes.includes(file.type);
    const isVideo = allowedVideoTypes.includes(file.type);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid file type. Upload JPG, PNG, WEBP images or MP4, WEBM, OGG, MOV videos.",
        },
        { status: 400 }
      );
    }

    // Maximum file sizes
    const maxImageSize = 5 * 1024 * 1024; // 5 MB
    const maxVideoSize = 50 * 1024 * 1024; // 50 MB

    if (isImage && file.size > maxImageSize) {
      return NextResponse.json(
        {
          success: false,
          message: "Image size must not exceed 5 MB.",
        },
        { status: 400 }
      );
    }

    if (isVideo && file.size > maxVideoSize) {
      return NextResponse.json(
        {
          success: false,
          message: "Video size must not exceed 50 MB.",
        },
        { status: 400 }
      );
    }

    // Create upload directory
    const uploadDirectory = path.join(
      process.cwd(),
      "public",
      "uploads",
      "news"
    );

    await fs.mkdir(uploadDirectory, {
      recursive: true,
    });

    // Get file extension
    const originalName = file.name;
    const extension = path.extname(originalName).toLowerCase();

    // Generate unique filename
    const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${extension}`;

    const filePath = path.join(uploadDirectory, uniqueName);

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save file
    await fs.writeFile(filePath, buffer);

    // Public URL
    const fileUrl = `/uploads/news/${uniqueName}`;

    return NextResponse.json({
      success: true,
      message: "File uploaded successfully.",
      url: fileUrl,
      type: isImage ? "image" : "video",
    });
  } catch (error) {
    console.error("NEWS UPLOAD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to upload file.",
      },
      { status: 500 }
    );
  }
}

