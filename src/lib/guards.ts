import { ROOM_CATEGORIES, SORT_OPTIONS, type RoomCategory, type SortOption } from '@/constants/enums'

export function isRoomCategory(value: string | undefined): value is RoomCategory {
  return ROOM_CATEGORIES.includes(value as RoomCategory)
}

export function isSortOption(value: string | null): value is SortOption {
  return SORT_OPTIONS.includes(value as SortOption)
}
