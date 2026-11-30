import { useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  HiOutlineCog,
  HiOutlinePhotograph,
} from "react-icons/hi";

import { uploadToCloudinary } from "../../../utils/cloudinary";

import SectionHeader from "../ServicesUI/SectionHeader";
import { inputClass } from "../ServicesUI/formStyles";
import FieldError from "../ServicesUI/FieldError";

export default function ServiceSettings() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const coverImage = watch("coverImage");
  const imagePreview = coverImage?.url || null;
  const [uploadingImage, setUploadingImage] = useState(false);

  /* Cover Image Upload */
  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    try {
      setUploadingImage(true);

      /*
       * Show local preview immediately
       */
      setValue(
        "coverImage",
        {
          url: previewUrl,
          public_id: "",
        },
        {
          shouldValidate: true,
          shouldDirty: true,
        }
      );

      /*
       * Upload to Cloudinary
       */
      const uploadedImage = await uploadToCloudinary(
        file,
        "event-maker/services"
      );

      /*
       * Replace local preview with Cloudinary image
       */
      setValue(
        "coverImage",
        {
          url: uploadedImage.url,
          public_id: uploadedImage.public_id,
        },
        {
          shouldValidate: true,
          shouldDirty: true,
        }
      );
    } catch (error) {
      console.error("Cover image upload error:", error);

      /*
       * Restore previous image if upload fails
       */
      // لا نغير القيمة هنا لو كانت صورة موجودة بالفعل
    } finally {
      setUploadingImage(false);

      event.target.value = "";
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

      <SectionHeader
        icon={<HiOutlineCog className="h-5 w-5" />}
        iconClass="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
        title="إعدادات الخدمة"
        description="الصورة الرئيسية وترتيب ظهور الخدمة"
      />

      <div className="space-y-6 p-5 sm:p-6">

        {/* =========================
            Cover Image
        ========================== */}

        <div>
          <label className="field-label">
            الصورة الرئيسية للخدمة
          </label>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr]">

            {/* Preview */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-700/30">

              <div className="aspect-video w-full">

                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Service cover"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-gray-400">
                    <HiOutlinePhotograph className="h-10 w-10" />

                    <span className="mt-2 text-xs">
                      لا توجد صورة
                    </span>
                  </div>
                )}

              </div>

            </div>

            {/* Upload */}
            <div className="flex flex-col justify-center">

              <label
                htmlFor="service-cover-image"
                className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 text-center transition hover:border-amber-400 hover:bg-amber-50/50 dark:border-gray-600 dark:bg-gray-700/30 dark:hover:border-amber-500"
              >

                {uploadingImage ? (
                  <>
                    <span className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-amber-500" />

                    <span className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                      جاري رفع الصورة...
                    </span>
                  </>
                ) : (
                  <>
                    <HiOutlinePhotograph className="h-8 w-8 text-gray-400" />

                    <span className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                      اضغط لاختيار الصورة
                    </span>

                    <span className="mt-1 text-xs text-gray-400">
                      JPG, PNG, WEBP
                    </span>
                  </>
                )}

                <input
                  id="service-cover-image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  disabled={uploadingImage}
                  className="hidden"
                />

              </label>

              <p className="field-hint mt-2">
                يفضل استخدام صورة عالية الجودة ومناسبة لأبعاد صورة الغلاف.
              </p>

              <FieldError
                message={errors?.coverImage?.message}
              />

            </div>
          </div>
        </div>

        {/* =========================
            Order
        ========================== */}

        <div className="max-w-sm">

          <label className="field-label">
            ترتيب الخدمة
          </label>

          <input
            type="number"
            min="0"
            {...register("order", {
              valueAsNumber: true,
            })}
            className={inputClass(errors?.order)}
          />

          <p className="field-hint">
            الرقم الأقل يظهر أولاً.
          </p>

          <FieldError
            message={errors?.order?.message}
          />

        </div>

      </div>
    </section>
  );
}