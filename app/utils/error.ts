export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function checkResponse(
  response: Response
): Promise<void> {
  if (response.ok) {
    return;
  }

  const data = await response.json().catch(() => null);

  const message =
    typeof data?.error === "string"
      ? data.error
      : `Permintaan gagal (${response.status})`;

  throw new ApiError(message, response.status);
}

export function getErrorMessage(
  error: unknown
): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof TypeError) {
    return "Permintaan gagal. Periksa koneksi atau server.";
  }

  if (error instanceof SyntaxError) {
    return "Respons server tidak dapat dibaca.";
  }

  return "Terjadi kesalahan yang tidak terduga.";
}