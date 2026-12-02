export function homeworkImageError(file: Pick<File, 'type' | 'size'>): string | null {
  if (!['image/png','image/jpeg','image/webp'].includes(file.type)) return 'PNG, JPG yoki WEBP, 5 MB gacha.';
  return file.size > 5 * 1024 * 1024 ? 'PNG, JPG yoki WEBP, 5 MB gacha.' : null;
}
