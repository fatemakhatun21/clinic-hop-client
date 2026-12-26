"use client";

import { profileImage } from "@/lib/profile-image.mjs";
import axios from "axios";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { apiOrigin } from "@/lib/auth-client";
import { validatePhoto } from "./auth-validation";

export function usePhotoUpload() {
  const uploaded = useRef(null);
  const [progress, setProgress] = useState(null);
  const [failure, setFailure] = useState("");

  async function upload(file) {
    if (uploaded.current?.file === file) return uploaded.current.image;
    setFailure("");
    setProgress(0);
    try {
      const { data } = await axios.post(apiOrigin + "/api/registration/photo", file, {
        headers: { "Content-Type": file.type },
        timeout: 45000,
        onUploadProgress: ({ loaded }) => setProgress(Math.min(100, Math.round(loaded * 100 / file.size))),
      });
      if (!data.image) throw new Error();
      uploaded.current = { file, image: data.image };
      return data.image;
    } catch (error) {
      const status = error.response?.status;
      const message = status === 429 ? "Upload limit reached. Try again in 15 minutes."
        : [400, 413, 415, 422].includes(status) ? "Choose a valid, still JPEG, PNG or WebP photo up to 5 MB and 25 megapixels."
        : "Photo upload failed. Check your connection and retry.";
      setFailure(message);
      return null;
    } finally {
      setProgress(null);
    }
  }

  return { upload, progress, failure, reset: () => setFailure("") };
}

export function ProfilePhoto({ register, error, upload, optional = false, currentImage }) {
  const [preview, setPreview] = useState("");
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function selectPhoto(event) {
    const files = event.target.files;
    upload.reset();
    setPreview(validatePhoto(files) === true ? URL.createObjectURL(files[0]) : "");
  }

  const message = error?.message || upload.failure;
  return (
    <div className="min-w-0">
      <label htmlFor="register-photo" className="mb-1.5 block text-sm font-medium">Profile photo{optional && " (optional)"}</label>
      <div className="flex items-center gap-3">
        {(preview || currentImage) && <Image unoptimized referrerPolicy="no-referrer" src={preview || profileImage(currentImage)} width={52} height={52} alt="Selected profile preview" className="size-13 shrink-0 rounded-full object-cover" />}
        <input
          id="register-photo"
          type="file"
          required={!optional}
          accept="image/jpeg,image/png,image/webp"
          aria-invalid={Boolean(message)}
          aria-describedby="photo-help photo-status"
          className="min-h-11 w-full min-w-0 cursor-pointer rounded-md border border-input text-sm file:mr-3 file:cursor-pointer file:bg-secondary file:px-3 file:py-3 file:font-medium file:text-foreground"
          {...register("photo", { validate: (files) => (optional && !files?.length) || validatePhoto(files), onChange: selectPhoto })}
        />
      </div>
      <p id="photo-help" className="mt-2 text-xs text-muted-foreground">
        JPEG, PNG or WebP, up to 5 MB. Your photo will be publicly hosted on ImgBB when you submit.
      </p>
      <div id="photo-status" role="status" className="mt-1 text-sm">
        {message && <p className="text-destructive">{message}</p>}
        {upload.progress !== null && (
          <>
            <progress className="w-full accent-primary" aria-label="Photo upload" max="100" value={upload.progress} />
            {upload.progress < 100 ? "Uploading photo " + upload.progress + "%" : "Processing photo…"}
          </>
        )}
      </div>
    </div>
  );
}
