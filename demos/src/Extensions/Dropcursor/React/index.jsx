import './styles.scss'

import Document from '@editorx/extension-document'
import Image from '@editorx/extension-image'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
import { Dropcursor } from '@editorx/extensions'
import { EditorContent, useEditor } from '@editorx/react'
import React from 'react'

export default () => {
  const editor = useEditor({
    extensions: [Document, Paragraph, Text, Image, Dropcursor],
    content: `
        <p>Try to drag around the image. While you drag, the editor should show a decoration under your cursor. The so called dropcursor.</p>
        <img src="https://placehold.co/800x400" />
      `,
  })

  return <EditorContent editor={editor} />
}
