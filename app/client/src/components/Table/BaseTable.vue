<script setup lang="ts">
import BaseButton from '@/components/Button/BaseButton.vue'
import Pagination from '@/components/Pagination/Pagination.vue'
import SkeletonTable from '@/components/SkeletonTable/SkeletonTable.vue'
import { computed, ref, useSlots } from 'vue'

export interface TableColumn {
  key: string
  label: string
  headerClass?: string
  cellClass?: string
}

const props = defineProps({
  columns: { type: Array as () => TableColumn[], required: true },
  data: { type: Array as () => any[], default: () => [] },
  loading: { type: Boolean, default: false },
  rowKey: { type: String, default: 'id' },
  showActions: { type: Boolean, default: true },
  showAdd: { type: Boolean, default: true },
  addLabel: { type: String, default: 'Tambah' },
  addDisabled: { type: Boolean, default: false },
  showEdit: { type: Boolean, default: true },
  showDelete: { type: Boolean, default: true },
  showSearch: { type: Boolean, default: true },
  searchPlaceholder: { type: String, default: 'Cari data' },
  showNumbering: { type: Boolean, default: true },
  withPagination: { type: Boolean, default: true },
  title: { type: String, default: '' },
  emptyTitle: { type: String, default: 'Belum ada data' },
  emptyText: { type: String, default: '' },
  pagination: {
    type: Object,
    default: () => ({ currentPage: 1, totalPages: 1, pages: [1], totalRow: 0, perPage: 10 }),
  },
})

const emit = defineEmits(['add', 'edit', 'delete', 'search', 'page-change'])

const unwrap = (v: any) => v?.value ?? v

const totalColumns = computed(() => {
  let count = props.columns.length
  if (props.showActions) count++
  if (props.showNumbering) count++
  return count
})

const pg = computed(() => ({
  currentPage: unwrap(props.pagination.currentPage) ?? 1,
  totalPages: unwrap(props.pagination.totalPages) ?? 1,
  pages: unwrap(props.pagination.pages) ?? [1],
  totalRow: unwrap(props.pagination.totalRow) ?? 0,
  perPage: unwrap(props.pagination.perPage) ?? 10,
}))

const calculateRowNumber = (index: number) => {
  if (!props.withPagination) return index + 1
  return (pg.value.currentPage - 1) * pg.value.perPage + index + 1
}

const slots = useSlots()
const showToolbar = computed(
  () => props.title || props.showSearch || props.showAdd || !!slots.filters || !!slots['custom-actions'],
)

// Debounce pencarian
const searchQuery = ref('')
let searchTimeout: ReturnType<typeof setTimeout> | null = null

const onSearch = () => {
  if (searchTimeout) clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => emit('search', searchQuery.value), 400)
}

const handlePageChange = (page: number) => {
  if (page >= 1 && page <= pg.value.totalPages) emit('page-change', page)
}

const resetSearch = () => {
  searchQuery.value = ''
}

defineExpose({ resetSearch })
</script>

<template>
  <section class="panel overflow-hidden">
    <div
      v-if="showToolbar"
      class="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <h2 v-if="title" class="font-display text-base font-semibold">{{ title }}</h2>
        <label v-if="showSearch" class="relative block w-full sm:max-w-xs">
          <span class="sr-only">{{ searchPlaceholder }}</span>
          <svg
            class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.45 4.39l3.08 3.08a.75.75 0 11-1.06 1.06l-3.08-3.08A7 7 0 012 9z"
              clip-rule="evenodd"
            />
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            :placeholder="searchPlaceholder"
            class="field-input pl-9"
            @input="onSearch"
          />
        </label>
        <slot name="filters"></slot>
      </div>

      <div class="flex shrink-0 items-center gap-2">
        <slot name="custom-actions"></slot>
        <slot name="actions">
          <BaseButton v-if="showAdd" :disabled="addDisabled" @click="$emit('add')">
            <template #icon-left>
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z"
                />
              </svg>
            </template>
            {{ addLabel }}
          </BaseButton>
        </slot>
      </div>
    </div>

    <SkeletonTable v-if="loading" :columns="totalColumns" :rows="5" />

    <div v-else-if="data.length === 0" class="flex flex-col items-center px-6 py-16 text-center">
      <svg
        class="h-10 w-10 text-line"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        aria-hidden="true"
      >
        <circle cx="12" cy="32" r="8" />
        <circle cx="36" cy="32" r="8" />
        <path d="M12 32l8-14h10l6 14M20 18l-3-5h-4M30 18l2-5h4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <slot name="empty">
        <p class="mt-3 font-medium">{{ emptyTitle }}</p>
        <p v-if="emptyText" class="mt-1 max-w-xs text-sm text-ink-mute">{{ emptyText }}</p>
      </slot>
    </div>

    <template v-else>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-line bg-chalk/50 text-[13px] text-ink-mute">
              <th v-if="showNumbering" class="w-12 py-2.5 pl-5 pr-2 font-medium">#</th>
              <th
                v-for="col in columns"
                :key="col.key"
                :class="['whitespace-nowrap px-4 py-2.5 font-medium', col.headerClass]"
              >
                {{ col.label }}
              </th>
              <th v-if="showActions" class="py-2.5 pl-4 pr-5 text-right font-medium">
                <span class="sr-only">Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr
              v-for="(row, rowIndex) in data"
              :key="row[rowKey] ?? rowIndex"
              class="transition-colors hover:bg-chalk/40"
            >
              <td v-if="showNumbering" class="py-3 pl-5 pr-2 text-xs text-ink-mute tabular-nums">
                {{ calculateRowNumber(rowIndex) }}
              </td>
              <td v-for="col in columns" :key="col.key" :class="['px-4 py-3 align-middle', col.cellClass]">
                <slot :name="`cell-${col.key}`" :col="col" :row="row" :value="row[col.key]" :index="rowIndex">
                  {{ row[col.key] ?? '-' }}
                </slot>
              </td>
              <td v-if="showActions" class="py-2 pl-4 pr-5">
                <div class="flex items-center justify-end gap-1">
                  <slot name="row-actions" :row="row" :index="rowIndex">
                    <button
                      v-if="showEdit"
                      type="button"
                      class="rounded-md px-2.5 py-1.5 text-sm text-ink-soft hover:bg-chalk hover:text-ink"
                      @click="$emit('edit', row)"
                    >
                      Ubah
                    </button>
                    <button
                      v-if="showDelete"
                      type="button"
                      class="rounded-md px-2.5 py-1.5 text-sm text-stop hover:bg-stop-bg"
                      @click="$emit('delete', row)"
                    >
                      Hapus
                    </button>
                  </slot>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Pagination
        v-if="withPagination && pg.totalRow > 0"
        :current-page="pg.currentPage"
        :total-pages="pg.totalPages"
        :pages="pg.pages"
        :total-row="pg.totalRow"
        :per-page="pg.perPage"
        @prev-page="handlePageChange(pg.currentPage - 1)"
        @next-page="handlePageChange(pg.currentPage + 1)"
        @page-now="handlePageChange"
      />
    </template>
  </section>
</template>
