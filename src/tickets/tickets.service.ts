import { Injectable } from '@nestjs/common';

@Injectable()
export class TicketsService {
  private tickets: any[] = [];

  create(ticket: any) {
    const newTicket = {
      id: Date.now(),
      ...ticket,
      status: 'open',
    };
    this.tickets.push(newTicket);
    return newTicket;
  }

  findAll() {
    return this.tickets;
  }

  update(id: number, updatedData: any) {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      Object.assign(ticket, updatedData);
      return ticket;
    }
    return { message: 'Ticket not found' };
  }

  delete(id: number) {
    this.tickets = this.tickets.filter(t => t.id !== id);
    return { message: 'Ticket deleted' };
  }
}