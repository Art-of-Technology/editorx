import './styles.scss'

import Code from '@editorx/extension-code'
import CodeBlock from '@editorx/extension-code-block'
import Document from '@editorx/extension-document'
import { BulletList, ListItem } from '@editorx/extension-list'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
import { TrailingNode } from '@editorx/extensions'
import { EditorContent, useEditor } from '@editorx/react'
import React from 'react'

export default () => {
  const editor = useEditor({
    extensions: [Document, Paragraph, Text, TrailingNode, Code, BulletList, ListItem, CodeBlock],
    content: `
        <p>A paragraph</p>
        <pre><code>There should be a paragraph right after this one, because it is a code-block</code></pre>
      `,
  })

  return <EditorContent editor={editor} />
}
