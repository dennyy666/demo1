<template>
  <div class="fe-query">
    <div class="title">
      <div>{{ title }}</div>
      <div class="handle">
        <div class="expand" :class="collapseFlag ? 'on' : ''">
          <el-button link type="primary" @click="onExpand">
            {{ collapseFlag ? '收起' : '展开' }}筛选
            <el-icon><ArrowUpBold /></el-icon>
          </el-button>
        </div>
        <div class="extra" v-if="!$slots.extra">
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button type="default" @click="onReset">重置</el-button>
        </div>
        <slot name="extra"></slot>
      </div>
    </div>
    <el-collapse-transition>
      <div class="content" v-show="collapseFlag">
        <div>
          <el-form :inline="true" :model="queryForm">
            <el-form-item label="表格模板">
              <el-select v-model="templateId" @change="templateChange" placeholder="请选择" filterable>
                <el-option
                  v-for="item in templateData"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id" />
              </el-select>
            </el-form-item>

            <el-form-item label="煤贸部门">
              <el-select
                v-model="queryForm.tagValue"
                placeholder="请选择"
                @change="groupChange"
                filterable
                clearable>
                <el-option label="全部" value="" />
                <el-option
                  v-for="item in groupTemp"
                  :key="item.tagValue"
                  :label="item.tagValueName"
                  :value="item.tagValue" />
              </el-select>
            </el-form-item>
            <el-form-item label="煤贸负责人">
              <el-select v-model="queryForm.reportUserNo" placeholder="请选择" filterable clearable>
                <el-option label="全部" value="" />
                <el-option
                  v-for="item in groupUserTemp"
                  :key="item.userNo"
                  :label="item.userName"
                  :value="item.userNo" />
              </el-select>
            </el-form-item>

            <el-form-item label="供应商">
              <el-select
                v-model="queryForm.supplierId"
                placeholder="请选择供应商"
                @change="supplierChange"
                filterable
                clearable>
                <el-option label="全部" value="" />
                <el-option
                  v-for="item in supplierTemp"
                  :key="item.supplierId"
                  :label="item.supplierName"
                  :value="item.supplierId" />
              </el-select>
            </el-form-item>
            <el-form-item label="合作公司">
              <el-select v-model="queryForm.companyId" placeholder="请选择合作公司" filterable clearable>
                <el-option label="全部" value="" />
                <el-option
                  v-for="item in invoiceCompnayTemp"
                  :key="item.companyId"
                  :label="item.companyName"
                  :value="item.companyId" />
              </el-select>
            </el-form-item>
            <el-form-item label="时间">
              <el-date-picker
                :clearable="false"
                :editable="false"
                v-model="queryForm.deliveryDate"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                type="daterange" />
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-collapse-transition>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'payment-search',
  };
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<{
      collapse?: boolean;
      title?: string;
    }>(),
    {
      collapse: true,
      title: '筛选查询：',
    }
  );

  const emit = defineEmits<{
    (e: 'update:collapse', value: boolean): void;
    (e: 'onQuery', queryForm: any): void;
    (e: 'onReset', queryForm: any): void;
  }>();

  const collapseFlag = ref(props.collapse);
  const onExpand = () => {
    collapseFlag.value = !collapseFlag.value;
    emit('update:collapse', collapseFlag.value);
  };

  // 默认时间范围
  const date = new Date();
  const defaultStartDate = date;
  const defaultEndDate = date;

  // 查询条件
  const queryForm = reactive({
    tagValue: '', // 煤源负责人的煤贸组
    reportUserNo: '', // 煤源负责人的用户编码
    supplierId: '', // 供应商id
    companyId: '', // 合作公司id
    deliveryDate: [defaultStartDate, defaultEndDate],
  });

  // ===== 以下下拉数据均为假数据 =====
  // 表格模板
  const templateData = ref([
    { id: 1, name: '默认模板' },
    { id: 2, name: '财务模板' },
  ]);
  const templateId = ref(1);
  const templateChange = () => {
    emit('onQuery', queryForm);
  };

  // 煤贸部门
  const groupTemp = ref([
    { tagValue: 'group1', tagValueName: '煤贸一部' },
    { tagValue: 'group2', tagValueName: '煤贸二部' },
  ]);

  // 煤贸负责人
  const groupUserTemp = ref<any[]>([]);
  const mockGroupUsers: Record<string, any[]> = {
    group1: [
      { userNo: 'u001', userName: '张三' },
      { userNo: 'u002', userName: '李四' },
    ],
    group2: [
      { userNo: 'u003', userName: '王五' },
      { userNo: 'u004', userName: '赵六' },
    ],
  };
  const getGroupUserTemp = () => {
    const list = mockGroupUsers[queryForm.tagValue] || [];
    groupUserTemp.value = queryForm.tagValue ? list : Object.values(mockGroupUsers).flat();
  };

  // 选择煤贸部门
  const groupChange = () => {
    queryForm.reportUserNo = '';
    getGroupUserTemp();
  };

  // 供应商
  const supplierTemp = ref([
    { supplierId: 's001', supplierName: '供应商A' },
    { supplierId: 's002', supplierName: '供应商B' },
    { supplierId: 's003', supplierName: '供应商C' },
  ]);

  // 合作公司
  const invoiceCompnayTemp = ref<any[]>([]);
  const mockCompanies: Record<string, any[]> = {
    s001: [
      { companyId: 'c001', companyName: '合作公司一' },
      { companyId: 'c002', companyName: '合作公司二' },
    ],
    s002: [
      { companyId: 'c003', companyName: '合作公司三' },
    ],
    s003: [
      { companyId: 'c004', companyName: '合作公司四' },
      { companyId: 'c005', companyName: '合作公司五' },
    ],
  };
  const getInvoiceCompanyTemp = () => {
    const list = mockCompanies[queryForm.supplierId] || [];
    invoiceCompnayTemp.value = queryForm.supplierId
      ? list
      : Object.values(mockCompanies).flat();
  };

  // 选择供应商
  const supplierChange = () => {
    queryForm.companyId = '';
    getInvoiceCompanyTemp();
  };

  const onQuery = () => {
    emit('onQuery', queryForm);
  };

  const onReset = () => {
    queryForm.tagValue = '';
    queryForm.reportUserNo = '';
    queryForm.supplierId = '';
    queryForm.companyId = '';
    queryForm.deliveryDate = [defaultStartDate, defaultEndDate];

    groupUserTemp.value = [];
    invoiceCompnayTemp.value = [];
    emit('onReset', queryForm);
  };

  onMounted(() => {
    getGroupUserTemp();
    getInvoiceCompanyTemp();
  });
</script>

<style scoped>
  .fe-query {
    background-color: #fff;
    border-radius: 4px;
    margin-bottom: 10px;
  }
  .fe-query .title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
    padding: 0 20px;
    font-size: 14px;
    color: #666666;
  }
  .fe-query .title .handle {
    display: flex;
  }
  .fe-query .extra {
    margin-left: 20px;
  }
  .fe-query .expand .el-icon {
    margin-left: 4px;
    transform: rotateZ(180deg);
    transition: all 0.3s ease;
  }
  .fe-query .expand.on .el-icon {
    margin-left: 4px;
    transform: rotateZ(0deg);
  }
  .fe-query .content {
    border-top: 1px dashed #e9e9e9;
  }
  .fe-query .content > div {
    padding: 24px 20px 6px;
  }
</style>


