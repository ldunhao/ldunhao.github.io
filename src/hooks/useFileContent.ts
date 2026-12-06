import { useEffect, useState } from 'react'
import type { PackageFile } from '@/lib/packageFiles'

export type FileLoadStatus = 'loading' | 'ready' | 'error'

export interface FileContentState {
  status: FileLoadStatus
  content: string
}

interface InternalState extends FileContentState {
  file: PackageFile | null
}

export function useFileContent(file: PackageFile | null): FileContentState {
  const [state, setState] = useState<InternalState>({
    file: null,
    status: 'loading',
    content: '',
  })

  useEffect(() => {
    if (!file) {
      return
    }

    let cancelled = false

    file
      .load()
      .then((content) => {
        if (!cancelled) {
          setState({ file, status: 'ready', content })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({ file, status: 'error', content: '' })
        }
      })

    return () => {
      cancelled = true
    }
  }, [file])

  if (!file) {
    return { status: 'error', content: '' }
  }

  if (state.file !== file) {
    return { status: 'loading', content: '' }
  }

  return { status: state.status, content: state.content }
}
