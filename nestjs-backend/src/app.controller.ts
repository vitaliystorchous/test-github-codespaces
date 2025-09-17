import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateMessageDto } from './dto/create-message.dto';
import { Message } from './entities/message.entity';
import { UpdateMessageDto } from './dto/update-message.dto';

@Controller('messages')
@ApiTags('messages')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  @ApiOperation({ summary: 'Create message' })
  async create(@Body() createMessageDto: CreateMessageDto): Promise<Message> {
    return this.appService.create(createMessageDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all messages' })
  async getAll(): Promise<Message[]> {
    return this.appService.getAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get message' })
  async getOne(@Param('id') id: string): Promise<Message> {
    return this.appService.getOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update message' })
  async update(@Param('id') id: string, @Body() updateMessageDto: UpdateMessageDto): Promise<Message> {
    return this.appService.update(id, updateMessageDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete message' })
  async delete(@Param('id') id: string): Promise<void> {
    this.appService.delete(id);
  }
}
