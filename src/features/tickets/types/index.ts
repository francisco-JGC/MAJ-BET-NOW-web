export type TicketStatus = 'valid' | 'voided';

export interface TicketLine {
  label: string;
  amount: number;
  prize: number;
  /**
   * Si esta jugada acertó. Lo resuelve el backend con `TicketEvaluator`:
   * las reglas de match viven ahí y no se reimplementan en el cliente.
   */
  isWinner: boolean;
  /** Lo que pagó ESTA línea. `prize` es el potencial, siempre > 0. */
  wonPrize: number;
  subGameId: string | null;
  subGameName: string | null;
  orderIndex: number;
}

export interface Ticket {
  id: string;
  folio: string;
  gameId: string;
  salePointId: string;
  salePointName: string | null;
  sellerId: string;
  sellerName: string | null;
  client: string | null;
  status: TicketStatus;
  voidedAt: string | null;
  voidedReason: string | null;
  total: number;
  totalPrize: number;
  count: number;
  drawAt: string;
  cutoffMinutes: number;
  drawExecuted: boolean;
  /** Premio ganado (evaluado contra draw_result). 0 si no ganó o si el sorteo aún no se ejecutó. */
  wonPrize: number;
  /** Número ganador del sorteo. `null` si el sorteo aún no se ejecutó. */
  winningNumber: string | null;
  lines: TicketLine[];
  createdAt: string;
  updatedAt: string;
}

export interface ListTicketsParams {
  salePointId?: string;
  gameId?: string;
  sellerId?: string;
  status?: TicketStatus;
  /** ISO 8601 with Managua offset (`-06:00`) — start of range, inclusive. */
  from?: string;
  /** ISO 8601 with Managua offset — end of range, inclusive. */
  to?: string;
  /** "HH:MM" wall clock in Managua — filter by draw schedule time. */
  drawTime?: string;
  /**
   * Búsqueda por folio (prefix) o cliente (anywhere), case-insensitive.
   * Cuando viene, el backend ignora `from`/`to`/`drawTime` — el objetivo
   * es encontrar el ticket sin importar cuándo se emitió.
   */
  search?: string;
  /** 0-indexed page for server-side pagination (default 0). */
  page?: number;
  /** Items per page (default 20). */
  limit?: number;
}

export interface ListTicketsResponse {
  items: Ticket[];
  /** Total de registros en el rango filtrado (para UI de paginación). */
  total: number;
  /** Suma de `total` (facturado) sobre TODOS los tickets válidos del rango. */
  totalBilled: number;
  /** Suma de premios ganados sobre TODOS los tickets válidos del rango. */
  totalWonPrize: number;
}

export interface VoidTicketPayload {
  /** Motivo — opcional. Vacío/omitido se persiste como `null` en el backend. */
  reason?: string;
}
