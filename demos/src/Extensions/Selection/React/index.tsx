import './styles.scss'

import Code from '@editorx/extension-code'
import Document from '@editorx/extension-document'
import { BulletList, ListItem } from '@editorx/extension-list'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
import { Selection } from '@editorx/extensions'
import { EditorContent, useEditor } from '@editorx/react'
import React from 'react'

export default () => {
  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      Selection.configure({
        className: 'selection',
      }),
      Code,
      BulletList,
      ListItem,
    ],
    content: `
        <p>
          The selection extension adds a class to the selection when the editor is blurred. That enables you to visually preserve the selection even though the editor is blurred. By default, it’ll add <code>.selection</code> classname.
        </p>
      `,

    onCreate: ctx => {
      ctx.editor.commands.setTextSelection({ from: 5, to: 30 })
    },
  })

  return <EditorContent editor={editor} />
}
