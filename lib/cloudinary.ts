import { v2 as cloudinary } from 'cloudinary'
import cloudinaryMapping from './cloudinary-mapping.json'

// Credentials come either from CLOUDINARY_URL (cloudinary://KEY:SECRET@CLOUD,
// which the SDK reads on its own) or from the separate variables below. Only
// pass the separate ones when set, so they never blank out CLOUDINARY_URL.
const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, CLOUDINARY_URL } = process.env

cloudinary.config({
  secure: true,
  ...(CLOUDINARY_CLOUD_NAME ? { cloud_name: CLOUDINARY_CLOUD_NAME } : {}),
  ...(CLOUDINARY_API_KEY ? { api_key: CLOUDINARY_API_KEY } : {}),
  ...(CLOUDINARY_API_SECRET ? { api_secret: CLOUDINARY_API_SECRET } : {}),
})
if (!cloudinary.config().cloud_name) cloudinary.config({ cloud_name: 'oudx4ztm' })

/** True when API credentials are present, so uploads can go to Cloudinary. */
export const isCloudinaryConfigured = Boolean(
  (CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET) || CLOUDINARY_URL?.startsWith('cloudinary://')
)

/**
 * Returns the Cloudinary CDN URL for a given local image path.
 * If the path is already a remote URL or not in the mapping, it returns it as-is.
 */
export function getCloudinaryUrl(localPath: string): string {
  if (!localPath) return ''
  if (localPath.startsWith('http://') || localPath.startsWith('https://')) {
    return localPath
  }
  const normalized = localPath.startsWith('/') ? localPath : `/${localPath}`
  return (cloudinaryMapping as Record<string, string>)[normalized] || localPath
}

export { cloudinary }
export default cloudinary
