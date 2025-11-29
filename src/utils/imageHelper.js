/**
 * Helper function untuk mendapatkan URL gambar yang benar
 * Backend sudah mengembalikan image_url yang lengkap, jadi langsung return
 */
export const getImageUrl = (imageUrl) => {
  // image_url dari backend sudah lengkap, langsung return
  return imageUrl || null;
};

/**
 * Validasi apakah string adalah URL yang valid
 */
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

