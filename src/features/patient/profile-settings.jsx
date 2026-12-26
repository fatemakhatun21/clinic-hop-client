import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProfilePhoto, usePhotoUpload } from "@/features/auth/profile-photo";
import { authenticatedFetch } from "@/lib/authenticated-fetch";

export function ProfileSettings({ profile, refetch, endpoint = "/api/patient/profile" }) {
  const upload = usePhotoUpload();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { name: profile.name, phone: profile.phone || "", bio: profile.bio || "" },
  });

  async function save({ name, phone, bio, photo }) {
    try {
      const changes = { name, phone, bio };
      if (photo?.length) {
        changes.image = await upload.upload(photo[0]);
        if (!changes.image) return;
      }
      const response = await authenticatedFetch(endpoint, {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(changes),
      });
      if (!response.ok) throw new Error();
      await refetch();
      toast.success("Profile saved.");
    } catch {
      toast.error("Could not save your profile. Please try again.");
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit(save)} noValidate aria-busy={isSubmitting}>
        <fieldset className="min-w-0 space-y-6" disabled={isSubmitting}>
          <ProfilePhoto optional currentImage={profile.image} register={register} error={errors.photo} upload={upload} />
          <h2 className="border-t border-border pt-5 text-lg font-semibold">Personal details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">Full name
              <Input maxLength={100} autoComplete="name" required {...register("name", {
                validate: value => !!value.trim() || "Enter your full name.",
              })} />
              {errors.name && <span className="text-destructive" role="alert">{errors.name.message}</span>}
            </label>
            <label className="grid gap-2 text-sm font-medium">Email (read only)
              <Input readOnly type="email" value={profile.email} className="bg-muted" />
            </label>
            <label className="grid gap-2 text-sm font-medium">Phone number
              <Input type="tel" autoComplete="tel" maxLength={24} placeholder="Include your country code" {...register("phone", {
                validate: value => !value.trim() || (/^\+?[\d ()-]{7,24}$/.test(value.trim()) &&
                  /^\d{7,15}$/.test(value.replace(/\D/g, ""))) || "Enter a phone number with 7 to 15 digits.",
              })} />
              {errors.phone && <span role="alert" className="text-destructive">{errors.phone.message}</span>}
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium">Bio
            <textarea maxLength={500} rows={4} className="rounded-md border border-input bg-background p-3 font-normal"
              placeholder="A short introduction (up to 500 characters)" {...register("bio")} />
          </label>
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving…" : "Save changes"}</Button>
        </fieldset>
      </form>
    </Card>
  );
}
