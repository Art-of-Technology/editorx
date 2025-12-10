/** @jsxImportSource @editorx/core */
import { mergeAttributes } from '@editorx/core'
import { Paragraph as BaseParagraph } from '@editorx/extension-paragraph'

export const Paragraph = BaseParagraph.extend({
  renderHTML({ HTMLAttributes }) {
    return (
      <p {...mergeAttributes(HTMLAttributes, { style: 'color: red' })}>
        <slot />
      </p>
    )
  },
})
