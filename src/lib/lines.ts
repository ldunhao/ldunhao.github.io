export interface NumberedLine {
  n: string
  text: string
}

export function toNumberedLines(content: string): NumberedLine[] {
  if (content === '') {
    return []
  }

  const rawLines = content.split(/\r?\n/)
  if (rawLines.length > 0 && rawLines[rawLines.length - 1] === '') {
    rawLines.pop()
  }

  const width = Math.max(2, String(rawLines.length).length)
  return rawLines.map((text, index) => ({
    n: String(index + 1).padStart(width, '0'),
    text,
  }))
}
