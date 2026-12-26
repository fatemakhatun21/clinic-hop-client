"use client";

import { profileImage } from "@/lib/profile-image.mjs";
import { Avatar } from "@base-ui/react/avatar";
import { UserRound } from "lucide-react";

export function DoctorAvatar({ image, large = false }) {
  return (
    <Avatar.Root aria-hidden="true" className={large
      ? "grid size-24 shrink-0 place-items-center overflow-hidden rounded-3xl bg-primary text-primary-foreground"
      : "grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-accent text-accent-foreground"}>
      {image && <Avatar.Image src={profileImage(image)} referrerPolicy="no-referrer" alt="" className="size-full object-cover" />}
      <Avatar.Fallback><UserRound className={large ? "size-9" : "size-5"} /></Avatar.Fallback>
    </Avatar.Root>
  );
}
