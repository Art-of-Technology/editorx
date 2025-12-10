export const style = `.editorx-invisible-character {
  height: 0;
  padding: 0;
  pointer-events: none;
  user-select: none;
  width: 0;
}

.editorx-invisible-character::before {
  caret-color: inherit;
  color: #aaa;
  display: inline-block;
  font-style: normal;
  font-weight: 400;
  line-height: 1em;
  width: 0;
}

.editorx-invisible-character--space::before {
  content: '·'
}

.editorx-invisible-character--break::before {
  content: '¬'
}

.editorx-invisible-character--paragraph::before {
  content: '¶'
}

.editorx-invisible-character + img.ProseMirror-separator {
  height: 0 !important;
  pointer-events: none;
  user-select: none;
  width: 0 !important;
}

.is-empty[data-placeholder].has-focus > .editorx-invisible-character {
  display: none;
}
`

export default style
