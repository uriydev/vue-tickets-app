export interface Ticket {
  id: number
  title: string
  description: string
  status: 'open' | 'in-progress' | 'closed'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
}

export interface CreateTicketData {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
}

export type TicketStatus = Ticket['status']
export type TicketPriority = Ticket['priority']