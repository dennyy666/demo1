<template>
    <el-card class="pwd-card" header="修改密码">
        <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
            <el-form-item label="原密码" prop="oldPassword">
                <el-input v-model="form.oldPassword" type="password" show-password placeholder="请输入原密码" />
            </el-form-item>

            <el-form-item label="新密码" prop="newPassword">
                <el-input v-model="form.newPassword" type="password" show-password placeholder="请输入新密码" />
            </el-form-item>

            <el-form-item label="确认密码" prop="confirmPassword">
                <el-input v-model="form.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
            </el-form-item>

            <el-form-item>
                <el-button type="primary" :loading="submitting" @click="handleSubmit">
                    确认修改
                </el-button>
            </el-form-item>
        </el-form>

        <!-- 滑块验证弹窗 -->
        <Vcode :show="showVerify" @success="onVerifySuccess" @close="showVerify = false" />
    </el-card>
</template>

<script setup lang="ts">
defineOptions({ name: 'updatePassword' })
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import Vcode from 'vue3-puzzle-vcode'
// import { updatePasswordApi } from '@/api/user' // 替换成你自己的接口

const formRef = ref<FormInstance>()
const showVerify = ref(false)
const submitting = ref(false)

const form = reactive({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
})

// 自定义校验：确认密码必须与新密码一致
const validateConfirm = (_rule: any, value: string, callback: any) => {
    if (value !== form.newPassword) {
        callback(new Error('两次输入的新密码不一致'))
    } else {
        callback()
    }
}

const rules: FormRules = {
    oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
    newPassword: [
        { required: true, message: '请输入新密码', trigger: 'blur' },
        { min: 8, max: 20, message: '密码长度为 8-20 位', trigger: 'blur' },
    ],
    confirmPassword: [
        { required: true, message: '请再次输入新密码', trigger: 'blur' },
        { validator: validateConfirm, trigger: 'blur' },
    ],
}

/**
 * 点击"确认修改"：先做表单校验，通过后才弹出滑块
 * 不要把滑块放在最前面，避免用户还没填完就被弹窗打断
 */
const handleSubmit = async () => {
    if (!formRef.value) return
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return

    // 表单校验通过，触发滑块验证
    showVerify.value = true
}

/**
 * 滑块验证通过回调
 * 注意：这里拿到的只是前端交互结果，真实校验仍要交给后端
 */
const onVerifySuccess = async (payload: any) => {
    showVerify.value = false
    submitting.value = true

    try {
        // payload 里通常包含 offset / token 等行为数据，需一并传给后端
        // 后端比对坐标通过后，再执行真正的改密逻辑
        // await updatePasswordApi({
        //   oldPassword: form.oldPassword,
        //   newPassword: form.newPassword,
        //   captchaToken: payload?.token,
        //   captchaOffset: payload?.offset,
        // })

        ElMessage.success('密码修改成功，请重新登录')
        formRef.value?.resetFields()
        // 可选：退出登录 / 跳转登录页
    } catch (err) {
        ElMessage.error('密码修改失败，请重试')
    } finally {
        submitting.value = false
    }
}
</script>

<style scoped>
.pwd-card {
    max-width: 520px;
    margin: 40px auto;
}
</style>