export class MissingConfigError extends Error {
  readonly missing: string[];

  constructor(missing: string[]) {
    super(
      `Supabase belum dikonfigurasi. Variabel yang hilang: ${missing.join(", ")}`,
    );
    this.name = "MissingConfigError";
    this.missing = missing;
  }
}

export function isMissingConfigError(error: unknown): error is MissingConfigError {
  return error instanceof MissingConfigError;
}
