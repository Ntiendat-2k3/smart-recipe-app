import { Skeleton } from '@ui'

export default function RecipeCardSkeleton() {
  return (
    <div className="bg-white dark:bg-surface-900 rounded-[2rem] border border-surface-100 dark:border-surface-800 shadow-glass overflow-hidden">
      <Skeleton height="12px" rounded="sm" />
      <div className="p-6 space-y-4">
        <Skeleton height="24px" width="75%" rounded="md" />
        <Skeleton height="16px" width="100%" rounded="md" />
        <Skeleton height="16px" width="60%" rounded="md" />
        <div className="flex gap-2 pt-2">
          <Skeleton height="24px" width="60px" rounded="full" />
          <Skeleton height="24px" width="70px" rounded="full" />
          <Skeleton height="24px" width="50px" rounded="full" />
        </div>
        <Skeleton height="40px" rounded="xl" className="mt-4" />
      </div>
    </div>
  )
}
