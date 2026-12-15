<template>
  <div class="cm-container">
    <div class="cm-content_margin">
      <div class="cm-search-wrap">
        <!-- 筛选标题行 -->
        <el-row class="cm-search-title">
          <el-col :span="4">筛选查询：</el-col>
          <el-col :span="20" class="cm-search-btns_wrap">
            <el-button @click="reset">清 空</el-button>
            <el-button type="primary" @click="search">查 询</el-button>
            <el-button link @click="toggleSearch">
              <span>{{ isOpenSearch ? '收起筛选' : '展开筛选' }}</span>
              <el-icon class="cm-stateIcon" :class="{ 'cm-closeIcon': isOpenSearch }">
                <!-- <CaretDown /> -->
              </el-icon>
            </el-button>
          </el-col>
        </el-row>

        <!-- 筛选表单 -->
        <el-form
          ref="searchFormRef"
          :model="searchForm"
          label-width="80px"
          class="cm-search-list"
          :class="{ 'cm-search-list_close': !isOpenSearch }"
        >
          <el-row :gutter="24">
            <el-col :span="6">
              <el-form-item label="开户人" prop="cardHolderName">
                <el-input
                  v-model="searchForm.cardHolderName"
                  placeholder="请输入开户人"
                  clearable
                />
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="开户行" prop="accountHoldeName">
                <el-input
                  v-model="searchForm.accountHoldeName"
                  placeholder="请输入开户行"
                  clearable
                />
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="银行卡号" prop="cardNo">
                <el-input
                  v-model="searchForm.cardNo"
                  placeholder="请输入银行卡号"
                  clearable
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
// import { CaretDown } from '@element-plus/icons-vue'
import type { FormInstance } from 'element-plus'

/**
 * 说明：
 * 原 Angular 代码中的 isOpenSearch 语义是相反的（true 时表单收起、按钮显示“展开筛选”）。
 * 这里按常规语义实现：isOpenSearch === true 表示筛选区域【展开】，false 表示【收起】，
 * 视觉效果与原代码保持一致。
 */

const emit = defineEmits<{
  (e: 'search', params: SearchForm): void
  (e: 'reset'): void
}>()

interface SearchForm {
  cardHolderName: string
  accountHoldeName: string
  cardNo: string
}

const searchFormRef = ref<FormInstance>()

/** 筛选区域是否展开 */
const isOpenSearch = ref(true)

/** 查询条件 */
const searchForm = reactive<SearchForm>({
  cardHolderName: '',
  accountHoldeName: '',
  cardNo: ''
})

/** 清空 */
const reset = () => {
  searchFormRef.value?.resetFields()
  emit('reset')
}

/** 查询 */
const search = () => {
  emit('search', { ...searchForm })
}

/** 展开 / 收起筛选 */
const toggleSearch = () => {
  isOpenSearch.value = !isOpenSearch.value
}
</script>

<style scoped>
.cm-search-wrap {
  background: #fff;
  padding: 16px 20px;
  border-radius: 4px;
}

.cm-search-title {
  display: flex;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 12px;
}

.cm-search-btns_wrap {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

/* 展开 / 收起动画 */
.cm-search-list {
  overflow: hidden;
  max-height: 600px;
  opacity: 1;
  transition: max-height 0.3s ease, opacity 0.3s ease;
}

.cm-search-list_close {
  max-height: 0;
  opacity: 0;
}

.cm-stateIcon {
  margin-left: 4px;
  font-size: 12px;
  transition: transform 0.3s ease;
}

.cm-closeIcon {
  transform: rotate(180deg);
}
</style>
