import type { RouteRecordRaw } from 'vue-router'

// 商品中心模块路由（挂在 /layout 下）
const productCenterRoutes: RouteRecordRaw[] = [
  {
    path: 'product-center',
    redirect: { name: 'productList' },
    meta: { title: '商品中心' },
    children: [
      {
        path: 'product-list',
        name: 'productList',
        meta: { title: '商品列表' },
        component: () => import('@/views/productCenter/productList/ProductList.vue'),
      },
      {
        path: 'product-publish',
        name: 'productPublish',
        meta: { title: '商品发布' },
        component: () => import('@/views/productCenter/productPublish/ProductPublish.vue'),
      },
      {
        path: 'inventory-management',
        name: 'inventoryManagement',
        meta: { title: '库存管理' },
        component: () => import('@/views/productCenter/inventoryManagement/InventoryManagement.vue'),
      },
    ],
  },
]

export default productCenterRoutes
