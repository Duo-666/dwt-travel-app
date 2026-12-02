// Phone cameras produce photos of 3-10 MB. Before saving one to IndexedDB we
// shrink it to at most MAX_SIDE pixels and re-encode it as JPEG (a few hundred KB),
// so the app stays fast and does not fill up the device's storage.
const MAX_SIDE = 1600;
const JPEG_QUALITY = 0.82;

// Works out the new size, keeping the shape of the photo. Never enlarges.
export function fitInside(width, height, maxSide = MAX_SIDE) {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

// Reads a File from the camera or gallery and returns a smaller JPEG Blob.
// Throws an Error with a user-friendly message if the file is not a usable image.
export async function preparePhoto(file) {
  if (!file.type.startsWith('image/')) {
    throw new Error('That file is not a photo. Choose an image instead.');
  }

  const image = await loadImage(file);
  const { width, height } = fitInside(image.naturalWidth, image.naturalHeight);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  // JPEG has no transparency: without this, see-through PNG areas would turn black
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);

  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY);
  });
  if (!blob) throw new Error('This photo could not be processed. Try another one.');
  return blob;
}

// Loads the file into an <img>. Browsers apply the camera's rotation information
// here, so portrait photos stay upright after being drawn on the canvas.
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('This photo could not be opened. Try a JPEG or PNG image.'));
    };
    image.src = url;
  });
}
