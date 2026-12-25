// Percentages keep the same centered crop on the board, in the tray and in previews.
type ImageDimensions = { width: number; height: number }

function imageSpan(size: number, { width, height }: ImageDimensions) {
  const ratio = width && height ? width / height : 1
  return { columns: size * Math.max(1, ratio), rows: size * Math.max(1, 1 / ratio) }
}

export function getBackgroundSize(size: number, dimensions: ImageDimensions) {
  const { columns, rows } = imageSpan(size, dimensions)
  return `${columns * 100}% ${rows * 100}%`
}

export function getBackgroundPosition(row: number, col: number, size: number, dimensions: ImageDimensions) {
  const { columns, rows } = imageSpan(size, dimensions)
  const left = (col + (columns - size) / 2) * 100 / (columns - 1)
  const top = (row + (rows - size) / 2) * 100 / (rows - 1)
  return `${left}% ${top}%`
}

/**
 * 加载图片并获取尺寸
 */
export const loadImage = (imageUrl: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new window.Image()
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight })
    }
    img.onerror = () => {
      reject(new Error('图片加载失败'))
    }
    img.src = imageUrl
  })
}
