<template>
  <div v-if="editor" class="container">
    <div class="control-group">
      <div class="button-group">
        <button @click="editor.chain().focus().toggleCode().run()" :class="{ 'is-active': editor.isActive('code') }">
          Toggle code
        </button>
        <button @click="editor.chain().focus().setCode().run()" :disabled="editor.isActive('code')">Set code</button>
        <button @click="editor.chain().focus().unsetCode().run()" :disabled="!editor.isActive('code')">
          Unset code
        </button>
      </div>
    </div>
    <editor-content :editor="editor" />
  </div>
</template>

<script>
import Code from '@editorx/extension-code'
import Document from '@editorx/extension-document'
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
      extensions: [Document, Paragraph, Text, Code],
      content: `
        <p>This isn’t code.</p>
        <p><code>This is code.</code></p>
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

  /* Code and preformatted text styles */
  code {
    background-color: var(--purple-light);
    border-radius: 0.4rem;
    color: var(--black);
    font-size: 0.85rem;
    padding: 0.25em 0.3em;
  }
}
</style>
