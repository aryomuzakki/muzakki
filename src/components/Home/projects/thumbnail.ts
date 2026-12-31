const CLOUDINARY_UPLOAD = "/image/upload/";

/** Card-sized version of a project image. The gallery still uses the original. */
export const getThumbnail = (src: string) => {
  if (src.startsWith("https://res.cloudinary.com/")) {
    return src.replace(CLOUDINARY_UPLOAD, `${CLOUDINARY_UPLOAD}f_auto,q_auto,w_800,c_limit/`);
  }
  // local images have an 800px wide "_thumb" file next to the original
  return src.replace(/\.webp$/, "_thumb.webp");
};
