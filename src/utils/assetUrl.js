export const assetUrl = (fileName) => {
  const normalizedFileName = fileName.replace(/^\/+/, '')

  return `${import.meta.env.BASE_URL}${normalizedFileName}`
}
