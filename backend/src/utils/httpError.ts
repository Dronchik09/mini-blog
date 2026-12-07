export interface HttpError extends Error {
  statusCode: number;
  details?: Record<string, string>;
}

export const createHttpError = (
  statusCode: number,
  message: string,
  details?: Record<string, string>,
): HttpError => {
  const error = new Error(message) as HttpError;
  error.statusCode = statusCode;
  if (details) {
    error.details = details;
  }
  return error;
};

export const isHttpError = (error: unknown): error is HttpError => {
  return (
    error instanceof Error &&
    typeof (error as Partial<HttpError>).statusCode === 'number'
  );
};
