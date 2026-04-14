import { Controller, Get, Post, Body, Patch, Delete, Param } from '@nestjs/common';
import { TicketsService } from './tickets.service';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  create(@Body() body) {
    return this.ticketsService.create(body);
  }

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.ticketsService.update(Number(id), body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.ticketsService.delete(Number(id));
  }
}