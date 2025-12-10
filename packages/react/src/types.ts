import type { NodeViewProps as CoreNodeViewProps } from '@editorx/core'
import type React from 'react'

export type ReactNodeViewProps<T = HTMLElement> = CoreNodeViewProps & {
  ref: React.RefObject<T | null>
}
