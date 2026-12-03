import type { ServiceError, ServiceResult } from '@/types/result';

export const success = <T>(data: T): ServiceResult<T> => ({ ok: true, data });

export const failure = <T>(error: ServiceError): ServiceResult<T> => ({ ok: false, error });
