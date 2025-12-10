import Bold from '@editorx/extension-bold'
// Option 2: Browser-only (lightweight)
// import { generateJSON } from '@editorx/core'
import Document from '@editorx/extension-document'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
// Option 1: Browser + server-side
import { generateJSON } from '@editorx/html'
import React, { useMemo } from 'react'

const html = '<p>Example <strong>Text</strong></p>'

export default () => {
  const output = useMemo(() => {
    return generateJSON(html, [
      Document,
      Paragraph,
      Text,
      Bold,
      // other extensions …
    ])
  }, [])

  return (
    <pre>
      <code>{JSON.stringify(output, null, 2)}</code>
    </pre>
  )
}
