import { Paragraph as BaseParagraph } from '@editorx/extension-paragraph'
import { VueNodeViewRenderer } from '@editorx/vue-3'

import Component from './Component.vue'

export default BaseParagraph.extend({
  addNodeView() {
    return VueNodeViewRenderer(Component)
  },
})
