<template>
  <div v-if="editor" class="container">
    <div className="control-group">
      <div className="button-group">
        <button @click="editor.chain().focus().setHardBreak().run()">Set hard break</button>
      </div>
    </div>
    <editor-content :editor="editor" />
  </div>
</template>

<script>
import Document from '@editorx/extension-document'
import HardBreak from '@editorx/extension-hard-break'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
import { Editor, EditorContent } from '@editorx/vue-3'

export default {
  components: {
    EditorContent,
  },

  data() {
    return {
      editor: null,
    }
  },

  mounted() {
    this.editor = new Editor({
      extensions: [Document, Paragraph, Text, HardBreak],
      content: `
        <p>
          This<br>
          is<br>
          a<br>
          single<br>
          paragraph<br>
          with<br>
          line<br>
          breaks.
        </p>
      `,
    })
  },

  beforeUnmount() {
    this.editor.destroy()
  },
}
</script>

<style lang="scss">
/* Basic editor styles */
.editorx {
  :first-child {
    margin-top: 0;
  }
}
</style>
