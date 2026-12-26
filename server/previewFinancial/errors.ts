/** Error whose message and code are safe to return to a client. */
export class FinancialError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = 'FinancialError';
  }
}
