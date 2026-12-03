export interface TicketLine {
  label: string;
  amount: number;
  prize: number;
  /** Si esta jugada acertó — resuelto por el backend. */
  isWinner: boolean;
  /** Lo que pagó ESTA línea. `prize` es el potencial. */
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
  status: 'valid' | 'voided';
  voidedAt: string | null;
  voidedReason: string | null;
  total: number;
  totalPrize: number;
  count: number;
  drawAt: string;
  cutoffMinutes: number;
  /** Número ganador del sorteo. `null` si aún no se ejecutó. */
  winningNumber: string | null;
  /** Marca visual — no afecta cálculos de pérdida ni listados. */
  isPaid: boolean;
  paidAt: string | null;
  lines: TicketLine[];
  createdAt: string;
  updatedAt: string;
}

/** One line the evaluator considered, with its winning status. */
export interface TicketLineEvaluation {
  label: string;
  amount: number;
  prize: number;
  wonPrize: number;
  isWinner: boolean;
  winningNumber: string | null;
  subGameId: string | null;
  subGameName: string | null;
}

export interface WinningTicket {
  ticket: Ticket;
  totalPrize: number;
  lines: TicketLineEvaluation[];
}

export interface ListWinnersParams {
  gameId?: string;
  salePointId?: string;
  sellerId?: string;
  from?: string;
  to?: string;
  drawTime?: string;
  /** Búsqueda por folio (prefix) o cliente (anywhere). Bypass rango. */
  search?: string;
}
