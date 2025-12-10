export function createStyleTag(style: string, nonce?: string, suffix?: string): HTMLStyleElement {
  const editorxStyleTag = <HTMLStyleElement>(
    document.querySelector(`style[data-editorx-style${suffix ? `-${suffix}` : ''}]`)
  )

  if (editorxStyleTag !== null) {
    return editorxStyleTag
  }

  const styleNode = document.createElement('style')

  if (nonce) {
    styleNode.setAttribute('nonce', nonce)
  }

  styleNode.setAttribute(`data-editorx-style${suffix ? `-${suffix}` : ''}`, '')
  styleNode.innerHTML = style
  document.getElementsByTagName('head')[0].appendChild(styleNode)

  return styleNode
}
