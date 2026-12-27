// Enough pixels to stay sharp when the photo is zoomed in, few enough to move it smoothly
const LONGEST_SIDE = 2048;

// Opens a photo from a file input as a canvas: upright, in its own proportions. Fails if the browser can't read it.
export async function readPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const { naturalWidth, naturalHeight } = image;
    const scale = Math.min(1, LONGEST_SIDE / Math.max(naturalWidth, naturalHeight));
    const photo = document.createElement("canvas");
    photo.width = Math.max(1, Math.round(naturalWidth * scale));
    photo.height = Math.max(1, Math.round(naturalHeight * scale));
    const context = photo.getContext("2d");
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, photo.width, photo.height);
    return photo;
  } finally {
    URL.revokeObjectURL(url);
  }
}
