export const loadCustomIconManual = (
  url: string,
): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    fetch(url)
      .then((response) => {
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        const img = new Image();
        // Crucial for WebGL textures cross-origin access
        img.crossOrigin = "Anonymous";

        img.onload = () => {
          resolve(img);
        };
        img.onerror = () =>
          reject(new Error("Browser failed to decode image format."));

        img.src = URL.createObjectURL(blob);
      })
      .catch((err) => reject(err));
  });
};
