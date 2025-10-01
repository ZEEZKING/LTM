export interface ActivityLog {
  id: number;
  userId: number;
  action: string;
  details?: string;
  timestamp: Date;
}

export interface CreateActivityLogData {
  userId: number;
  action: string;
  details?: string;
}