import { Injectable, NotFoundException } from '@nestjs/common';
import { Message } from './entities/message.entity';
import { CreateMessageDto } from './dto/create-message.dto';
import { v4 as uuid } from 'uuid'
import { UpdateMessageDto } from './dto/update-message.dto';

@Injectable()
export class AppService {
  private messages: Message[] = [];

  create(createMessageDto: CreateMessageDto): Message {
    const message: Message = {
      id: uuid(),
      ...createMessageDto,
    }
    this.messages.push(message);
    return message;
  }

  getAll(): Message[] {
    return this.messages;
  }

  getOne(id: string): Message {
    const message = this.messages.find((message) => message.id === id);
    if (message) {
      return message;
    } else {
      throw new NotFoundException("message is not found");
    }
  }

  update(id: string, updateMessageDto: UpdateMessageDto): Message {
    const messageIndex = this.messages.findIndex((message) => message.id === id);
    if (messageIndex === -1) {
      throw new NotFoundException('message not found')
    }
    const message = this.messages[messageIndex]
    const updatedMessage = {
      ...message,
      ...updateMessageDto,
    }
    this.messages.splice(messageIndex, 1, updatedMessage)
    return updatedMessage;
  }

  delete(id: string): void {
    const messageIndex = this.messages.findIndex((message) => message.id === id);
    if (messageIndex === -1) {
      throw new NotFoundException('message not found')
    }
    this.messages.splice(messageIndex, 1)
  }
}
