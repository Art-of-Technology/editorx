<template>
  <div class="container">
    <div class="control-group">
      <div class="button-group"><button @click="countUp">INC</button> = {{ count }}</div>
    </div>
    <EditorXComponent :count="count" />
  </div>
</template>

<script>
import EditorXComponent from './EditorXComponent.vue'

export default {
  components: {
    EditorXComponent,
  },

  data() {
    return {
      count: 0,
    }
  },

  methods: {
    countUp() {
      this.count += 1
    },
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
