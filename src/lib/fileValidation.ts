import { fileTypeFromBuffer } from 'file-type'

const ALLOWED_MIME_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png'])
const MAX_FILE_SIZE_BYTES = Number(process.env.MAX_UPLOAD_SIZE_BYTES) || 5 * 1024 * 1024 // 5MB default

export interface FileValidationResult {
  valid: boolean
  error?: string
  detectedMimeType?: string
}

/**
 * Validates an uploaded file by sniffing its actual content (magic
 * bytes), never trusting the client-declared MIME type or filename
 * extension — a file renamed from .exe to .pdf will be caught here
 * because its real content doesn't match any allowed signature.
 */
export const validateUploadedFile = async (buffer: Buffer): Promise<FileValidationResult> => {
  if (buffer.byteLength > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: `File exceeds the maximum allowed size of ${MAX_FILE_SIZE_BYTES / (1024 * 1024)}MB.` }
  }

  const detected = await fileTypeFromBuffer(buffer)

  if (!detected || !ALLOWED_MIME_TYPES.has(detected.mime)) {
    return {
      valid: false,
      error: 'Only PDF, JPG and PNG files are accepted.',
      detectedMimeType: detected?.mime,
    }
  }

  return { valid: true, detectedMimeType: detected.mime }
}
