export interface PaginatedResponse<T> {
  itemCount: number;
  totalItemCount: number;
  items: T[];
}