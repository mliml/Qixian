<template>
  <div class="signature-pad-container">
    <div class="signature-pad-wrapper" :class="{ 'has-signature': hasSignature }">
      <canvas
        ref="canvasRef"
        class="signature-canvas"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="stopDrawing"
        @mouseleave="stopDrawing"
        @touchstart.prevent="handleTouchStart"
        @touchmove.prevent="handleTouchMove"
        @touchend.prevent="stopDrawing"
      />
      <div v-if="!hasSignature && !isDrawing" class="signature-placeholder">
        {{ placeholder }}
      </div>
    </div>
    <div class="signature-actions">
      <el-button size="small" @click="clearSignature">
        <el-icon><Delete /></el-icon>
        清除
      </el-button>
    </div>
    <img v-if="previewUrl" :src="previewUrl" class="signature-preview" style="display: none;" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  width: {
    type: Number,
    default: 400
  },
  height: {
    type: Number,
    default: 150
  },
  lineWidth: {
    type: Number,
    default: 2
  },
  lineColor: {
    type: String,
    default: '#000000'
  },
  placeholder: {
    type: String,
    default: '请在此处签名'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const canvasRef = ref(null)
const isDrawing = ref(false)
const hasSignature = ref(false)
const previewUrl = ref('')

let ctx = null
let lastX = 0
let lastY = 0

const initCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas) return

  // Set canvas size
  canvas.width = props.width
  canvas.height = props.height

  ctx = canvas.getContext('2d')
  ctx.strokeStyle = props.lineColor
  ctx.lineWidth = props.lineWidth
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // Load existing signature if provided
  if (props.modelValue) {
    loadSignature(props.modelValue)
  }
}

const loadSignature = (base64) => {
  if (!base64 || !ctx) return

  const img = new Image()
  img.onload = () => {
    ctx.clearRect(0, 0, props.width, props.height)
    ctx.drawImage(img, 0, 0)
    hasSignature.value = true
    previewUrl.value = base64
  }
  img.src = base64
}

const getCoordinates = (e) => {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height

  if (e.touches) {
    return {
      x: (e.touches[0].clientX - rect.left) * scaleX,
      y: (e.touches[0].clientY - rect.top) * scaleY
    }
  }

  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  }
}

const startDrawing = (e) => {
  if (props.disabled) return

  isDrawing.value = true
  const { x, y } = getCoordinates(e)
  lastX = x
  lastY = y

  ctx.beginPath()
  ctx.moveTo(x, y)
}

const draw = (e) => {
  if (!isDrawing.value || props.disabled) return

  const { x, y } = getCoordinates(e)

  ctx.lineTo(x, y)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x, y)

  lastX = x
  lastY = y
  hasSignature.value = true
}

const stopDrawing = () => {
  if (!isDrawing.value) return

  isDrawing.value = false
  ctx.closePath()

  // Export signature as base64
  if (hasSignature.value) {
    const base64 = canvasRef.value.toDataURL('image/png')
    previewUrl.value = base64
    emit('update:modelValue', base64)
    emit('change', base64)
  }
}

const handleTouchStart = (e) => {
  startDrawing(e)
}

const handleTouchMove = (e) => {
  draw(e)
}

const clearSignature = () => {
  if (!ctx) return

  ctx.clearRect(0, 0, props.width, props.height)
  hasSignature.value = false
  previewUrl.value = ''
  emit('update:modelValue', '')
  emit('change', '')
}

// Watch for external value changes
watch(() => props.modelValue, (newVal) => {
  if (newVal && newVal !== previewUrl.value) {
    loadSignature(newVal)
  } else if (!newVal && hasSignature.value) {
    clearSignature()
  }
})

// Handle resize
const handleResize = () => {
  const savedSignature = previewUrl.value
  nextTick(() => {
    initCanvas()
    if (savedSignature) {
      loadSignature(savedSignature)
    }
  })
}

onMounted(() => {
  initCanvas()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// Expose methods
defineExpose({
  clear: clearSignature,
  getSignature: () => previewUrl.value,
  isEmpty: () => !hasSignature.value
})
</script>

<style lang="scss" scoped>
.signature-pad-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.signature-pad-wrapper {
  position: relative;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background: #fafafa;
  overflow: hidden;

  &.has-signature {
    border-style: solid;
    border-color: #409eff;
  }
}

.signature-canvas {
  display: block;
  width: 100%;
  height: auto;
  cursor: crosshair;
  touch-action: none;
}

.signature-placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #c0c4cc;
  font-size: 14px;
  pointer-events: none;
  user-select: none;
}

.signature-actions {
  display: flex;
  justify-content: flex-end;
}

.signature-preview {
  max-width: 100%;
  height: auto;
}
</style>
