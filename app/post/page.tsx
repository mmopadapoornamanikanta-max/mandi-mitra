"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { addListing, uploadCropPhoto } from "@/lib/listings";
import { supabase } from "@/lib/supabase";

const CROPS = ["Tomato", "Chilli", "Paddy", "Cotton", "Onion"] as const;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

interface FormErrors {
  crop?: string;
  quantity?: string;
  price?: string;
  village?: string;
  phone?: string;
}

export default function PostCropPage() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [crop, setCrop] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState<"quintal" | "kg">("quintal");
  const [price, setPrice] = useState("");
  const [village, setVillage] = useState("");
  const [phone, setPhone] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) {
        router.replace("/login");
      } else {
        setIsCheckingAuth(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted && !session) {
        router.replace("/login");
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    setPhotoError(null);
    setSuccess(false);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select an image file (JPG, PNG, etc.).");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Photo must be 2 MB or smaller.");
      e.target.value = "";
      return;
    }

    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  function handleRemovePhoto() {
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(null);
    setPhotoPreview(null);
    setPhotoError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  if (isCheckingAuth) {
    return (
      <p className="rounded-2xl border border-border bg-cream px-4 py-6 text-center text-sm font-medium text-bistre/80">
        Checking login...
      </p>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(false);
    setSubmitError(null);

    const nextErrors: FormErrors = {};
    const parsedQty = Number(quantity);
    const parsedPrice = Number(price);

    if (!crop) {
      nextErrors.crop = "Please select a crop.";
    }
    if (!quantity || Number.isNaN(parsedQty) || parsedQty <= 0) {
      nextErrors.quantity = "Quantity must be greater than 0.";
    }
    if (!price || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      nextErrors.price = "Expected price must be greater than 0.";
    }
    if (!village.trim()) {
      nextErrors.village = "Please enter your village.";
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      let photoUrl: string | null = null;
      if (photoFile) {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          router.replace("/login");
          return;
        }

        photoUrl = await uploadCropPhoto(photoFile, session.user.id);
      }

      await addListing({
        crop,
        quantity: parsedQty,
        unit,
        price: parsedPrice,
        village: village.trim(),
        farmer: "Farmer",
        phone: phone.trim(),
        photoUrl,
      });

      setCrop("");
      setQuantity("");
      setUnit("quintal");
      setPrice("");
      setVillage("");
      setPhone("");
      handleRemovePhoto();
      setErrors({});
      setSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not post crop. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-xl font-bold text-moss">Post Your Crop</h1>
        <p className="text-xs font-semibold text-bistre/85">
          Buyers will contact you directly
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4">
        <div className="space-y-4 rounded-2xl border border-border bg-cream p-4">
          {/* Crop */}
          <div>
            <label
              htmlFor="crop"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Crop
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-moss bg-cream px-3 py-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-tile text-brown">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
                </svg>
              </span>
              <select
                id="crop"
                value={crop}
                onChange={(e) => {
                  setCrop(e.target.value);
                  setSuccess(false);
                }}
                className="w-full bg-transparent text-sm text-bistre focus:outline-none"
              >
                <option value="">Select crop</option>
                {CROPS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            {errors.crop && (
              <p className="mt-1 text-xs font-medium text-danger">
                {errors.crop}
              </p>
            )}
          </div>

          {/* Quantity + Unit toggle */}
          <div>
            <label
              htmlFor="quantity"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Quantity
            </label>
            <div className="flex items-center gap-2.5">
              <input
                id="quantity"
                type="number"
                min="0"
                step="any"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setSuccess(false);
                }}
                placeholder="e.g. 25"
                className="w-2/5 rounded-xl border-[1.5px] border-moss bg-cream px-3 py-2.5 text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
              />
              <div className="flex flex-1 overflow-hidden rounded-xl border border-border">
                <button
                  type="button"
                  onClick={() => setUnit("quintal")}
                  className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
                    unit === "quintal"
                      ? "border-r border-moss bg-apple text-bistre"
                      : "bg-cream text-bistre"
                  }`}
                >
                  Quintal
                </button>
                <button
                  type="button"
                  onClick={() => setUnit("kg")}
                  className={`flex-1 py-2.5 text-sm font-bold transition-colors ${
                    unit === "kg"
                      ? "border-l border-moss bg-apple text-bistre"
                      : "bg-cream text-bistre"
                  }`}
                >
                  Kg
                </button>
              </div>
            </div>
            {errors.quantity && (
              <p className="mt-1 text-xs font-medium text-danger">
                {errors.quantity}
              </p>
            )}
          </div>

          {/* Expected price */}
          <div>
            <label
              htmlFor="price"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Expected price
            </label>
            <div className="flex items-center gap-2 rounded-xl border-[1.5px] border-moss bg-cream px-3.5 py-2.5">
              <span className="text-sm font-bold text-bistre">₹</span>
              <input
                id="price"
                type="number"
                min="0"
                step="any"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  setSuccess(false);
                }}
                placeholder="e.g. 2,400"
                className="w-full bg-transparent text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
              />
              <span className="shrink-0 text-sm text-bistre/85">/{unit}</span>
            </div>
            {errors.price && (
              <p className="mt-1 text-xs font-medium text-danger">
                {errors.price}
              </p>
            )}
          </div>

          {/* Village */}
          <div>
            <label
              htmlFor="village"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Village
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-moss bg-cream px-3 py-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-tile text-brown">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
              <input
                id="village"
                type="text"
                value={village}
                onChange={(e) => {
                  setVillage(e.target.value);
                  setSuccess(false);
                }}
                placeholder="Your village"
                className="w-full bg-transparent text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
              />
            </div>
            {errors.village && (
              <p className="mt-1 text-xs font-medium text-danger">
                {errors.village}
              </p>
            )}
          </div>

          {/* Phone number */}
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Your phone number
            </label>
            <div className="flex items-center gap-2 rounded-xl border-[1.5px] border-moss bg-cream px-3.5 py-2.5">
              <span className="border-r border-border pr-2 text-sm font-bold text-bistre">
                +91
              </span>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSuccess(false);
                }}
                placeholder="Enter 10-digit number"
                className="w-full bg-transparent text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-danger">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Photo box */}
        <div className="mt-3.5">
          <input
            ref={fileInputRef}
            id="crop-photo"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />

          {photoPreview ? (
            <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-moss bg-cream px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoPreview}
                  alt="Selected crop preview"
                  className="h-12 w-12 shrink-0 rounded-lg border border-border object-cover"
                />
                <span className="truncate text-sm font-bold text-bistre">
                  {photoFile?.name ?? "Crop photo"}
                </span>
              </div>
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="shrink-0 text-xs font-bold text-danger underline underline-offset-2"
              >
                Remove
              </button>
            </div>
          ) : (
            <label
              htmlFor="crop-photo"
              className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-border bg-cream px-4 py-3.5 transition-colors hover:bg-tile/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-tile text-brown">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm8 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </span>
              <span className="text-sm font-bold text-bistre">
                Add crop photo (optional)
              </span>
            </label>
          )}

          {photoError && (
            <p className="mt-1 text-xs font-medium text-danger">
              {photoError}
            </p>
          )}
        </div>

        {submitError && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-danger bg-cream px-4 py-2.5 text-center text-sm font-semibold text-danger"
          >
            {submitError}
          </p>
        )}

        {success && (
          <p
            role="status"
            className="mt-3 rounded-xl border border-moss bg-tile px-4 py-2.5 text-center text-sm font-bold text-moss"
          >
            Crop posted!
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 w-full rounded-full bg-moss py-3.5 text-center text-sm font-bold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
        >
          {isSubmitting ? "Posting..." : "Post Crop"}
        </button>
      </form>
    </div>
  );
}
