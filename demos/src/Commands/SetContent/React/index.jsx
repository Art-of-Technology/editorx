import './styles.scss'

import Mentions from '@editorx/extension-mention'
import { Color, TextStyle } from '@editorx/extension-text-style'
import { EditorProvider } from '@editorx/react'
import StarterKit from '@editorx/starter-kit'
import React from 'react'

const extensions = [Color, TextStyle, StarterKit, Mentions]

const content = ''

export default () => {
  return <EditorProvider extensions={extensions} content={content}></EditorProvider>
}
