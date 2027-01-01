const CLOUDINARY_UPLOAD = "/image/upload/";

const transform = (src: string, options: string) =>
  src.startsWith("https://res.cloudinary.com/")
    ? src.replace(CLOUDINARY_UPLOAD, `${CLOUDINARY_UPLOAD}${options}/`)
    : null;

/** Card-sized version of a project image. The gallery still uses the original. */
export const getThumbnail = (src: string) => {
  const thumbnail = transform(src, "f_auto,q_auto,w_800,c_limit");
  if (thumbnail) return thumbnail;

  // local images have an 800px wide "_thumb" file next to the original
  return src.replace(/\.webp$/, "_thumb.webp");
};

/** Page-sized version for the project page. */
export const getLargeImage = (src: string) =>
  transform(src, "f_auto,q_auto,w_1600,c_limit") ?? src;

/** Link preview image. JPEG, because some chat apps don't show WebP. */
export const getShareImage = (src: string) =>
  transform(src, "f_jpg,q_auto,w_1200,h_630,c_fill,g_north") ?? src;
