export interface Recording {
  id: string;
  interviewId: string;
  startedAt: Date;
  endedAt?: Date;
  duration: number;                     // segundos
  fileSize: number;                     // bytes
  format: 'webm' | 'mp4';
  uploadStatus: 'UPLOADING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  uploadProgress: number;               // 0-100
  url?: string;
}
