// hooks/useProfilePicture.ts
// ----------------------------------------------------------
// Drop-in hook for StudioIdentitySection.
// Handles: local preview → POST to Express → Cloudinary URL
// ----------------------------------------------------------

import { useState, useRef } from "react";

type Status = "idle" | "uploading" | "success" | "error";

export function useProfilePicture(userId: string, token: string | null, initialUrl?: string) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialUrl ?? null);
  const [cloudUrl, setCloudUrl] = useState<string | null>(initialUrl ?? null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function openPicker() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side validation
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Only JPG, PNG, or WEBP files are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File must be under 5 MB.");
      return;
    }

    if (!userId || !token) {
      setError("You must be logged in to upload a profile picture.");
      setStatus("error");
      return;
    }

    setError(null);

    // Show instant local preview while upload happens in background
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setStatus("uploading");

    try {
      const formData = new FormData();
      formData.append("profilePicture", file); // must match upload.single("profilePicture") on backend

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/${userId}/profile-picture`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            // Do NOT set Content-Type manually — browser sets multipart boundary automatically
          },
          body: formData,
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "Upload failed.");
      }

      const { profilePictureUrl } = await res.json();

      // Replace blob URL with the permanent Cloudinary URL
      URL.revokeObjectURL(localUrl);
      setPreviewUrl(profilePictureUrl);
      setCloudUrl(profilePictureUrl);
      setStatus("success");
    } catch (err: any) {
      setError(err.message ?? "Something went wrong.");
      setStatus("error");
      // Keep showing the local preview so the user sees what they picked
    } finally {
      // Reset input so the same file can be re-selected if needed
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleRemove() {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setCloudUrl(null);
    setError(null);
    setStatus("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return {
    previewUrl,       // show this as <img src={previewUrl} />
    cloudUrl,         // permanent Cloudinary URL (null until upload succeeds)
    status,           // "idle" | "uploading" | "success" | "error"
    error,
    fileInputRef,
    openPicker,
    handleFileChange,
    handleRemove,
  };
}