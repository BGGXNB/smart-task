<template>
  <!-- 遮罩层 -->
  <div v-if="visible" class="modal-overlay" @click="handleClose">
    <!-- 表单容器（阻止点击事件冒泡） -->
    <div class="modal-container" @click.stop>
      <!-- 表单头部 -->
      <div class="modal-header">
        <h3 class="modal-title">{{ isEdit ? '编辑任务' : '新建任务' }}</h3>
        <button class="close-btn" @click="handleClose">×</button>
      </div>

      <!-- 表单主体 -->
      <form class="task-form" @submit.prevent="handleSubmit">
        <!-- 标题 -->
        <div class="form-item">
          <label class="form-label">
            任务标题 <span class="required">*</span>
          </label>
          <input
            v-model="formData.title"
            type="text"
            class="form-input"
            placeholder="请输入任务标题"
            maxlength="50"
          />
        </div>

        <!-- 描述 -->
        <div class="form-item">
          <label class="form-label">任务描述</label>
          <textarea
            v-model="formData.description"
            class="form-textarea"
            placeholder="请输入任务描述（选填）"
            rows="3"
            maxlength="200"
          ></textarea>
        </div>

        <!-- 优先级 + 分类（同一行） -->
        <div class="form-row">
          <div class="form-item">
            <label class="form-label">优先级</label>
            <select v-model="formData.priority" class="form-select">
              <option value="high">高优先级</option>
              <option value="medium">中优先级</option>
              <option value="low">低优先级</option>
            </select>
          </div>

          <div class="form-item">
            <label class="form-label">分类</label>
            <select v-model="formData.category" class="form-select">
              <option value="work">工作</option>
              <option value="study">学习</option>
              <option value="life">生活</option>
            </select>
          </div>
        </div>

        <!-- 截止日期 -->
        <div class="form-item">
          <label class="form-label">截止日期</label>
          <input
            v-model="formData.deadline"
            type="date"
            class="form-input"
          />
        </div>

        <!-- 表单按钮 -->
        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="handleClose">
            取消
          </button>
          <button type="submit" class="btn-submit">
            {{ isEdit ? '保存修改' : '创建任务' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

// Props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  // 编辑时传入的任务数据，新建时为 null
  taskData: {
    type: Object,
    default: null,
  },
})

// Emit
const emit = defineEmits(['close', 'submit'])

// 是否是编辑模式
const isEdit = ref(false)

// 表单数据
const formData = ref({
  title: '',
  description: '',
  priority: 'medium',
  category: 'work',
  deadline: '',
})

// 监听 visible 变化，打开弹窗时初始化数据
watch(
  () => props.visible,
  (newVal) => {
    if (newVal) {
      if (props.taskData) {
        // 编辑模式：填充已有数据
        isEdit.value = true
        formData.value = { ...props.taskData }
      } else {
        // 新建模式：重置为默认值
        isEdit.value = false
        formData.value = {
          title: '',
          description: '',
          priority: 'medium',
          category: 'work',
          deadline: '',
        }
      }
    }
  }
)

// 关闭弹窗
const handleClose = () => {
  emit('close')
}

// 提交表单
const handleSubmit = () => {
  // 表单验证
  if (!formData.value.title.trim()) {
    alert('请输入任务标题')
    return
  }

  // 把表单数据传给父组件
  emit('submit', { ...formData.value })
}
</script>

<style scoped>
/* 遮罩层：覆盖整个屏幕 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

/* 表单容器 */
.modal-container {
  background: white;
  border-radius: 12px;
  width: 500px;
  max-width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 头部 */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  transition: all 0.2s;
}

.close-btn:hover {
  background: #f0f0f0;
  color: #333;
}

/* 表单主体 */
.task-form {
  padding: 24px;
}

.form-item {
  margin-bottom: 16px;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-item {
  flex: 1;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}

.required {
  color: #f5222d;
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  background: #fff;
  transition: border-color 0.2s;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

/* 按钮区 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.btn-cancel,
.btn-submit {
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-cancel {
  background: #f5f5f5;
  color: #666;
}

.btn-cancel:hover {
  background: #e8e8e8;
}

.btn-submit {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 500;
}

.btn-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}
</style>