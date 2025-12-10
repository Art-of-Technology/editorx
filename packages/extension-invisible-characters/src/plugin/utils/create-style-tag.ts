export const createStyleTag = (style: string, nonce?: string): HTMLStyleElement => {
  const editorxStyleTag = <HTMLStyleElement>(
    document.querySelector('style[data-editorx-extension-invisible-characters-style]')
  )

  if (editorxStyleTag !== null) {
    return editorxStyleTag
  }

  const styleNode = document.createElement('style')

  if (nonce) {
    styleNode.setAttribute('nonce', nonce)
  }

  styleNode.setAttribute('data-editorx-extension-invisible-characters-style', '')
  styleNode.innerHTML = style
  document.getElementsByTagName('head')[0].appendChild(styleNode)

  return styleNode
}

export default createStyleTag
