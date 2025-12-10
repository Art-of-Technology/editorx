import './styles.scss'

import Document from '@editorx/extension-document'
import Image from '@editorx/extension-image'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
import { Gapcursor } from '@editorx/extensions'
import { EditorContent, useEditor } from '@editorx/react'
import React from 'react'

export default () => {
  const editor = useEditor({
    extensions: [Document, Paragraph, Text, Image, Gapcursor],
    content: `
        <p>Try to move the cursor after the image with your arrow keys! You should see a horizontal blinking cursor below the image. This is the gapcursor.</p>
        <img src="https://placehold.co/800x400" />
      `,
  })

  return <EditorContent editor={editor} />
}
