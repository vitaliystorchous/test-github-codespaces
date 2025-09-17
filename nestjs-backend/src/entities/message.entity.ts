import { ApiProperty } from "@nestjs/swagger";

export class Message {
    @ApiProperty()
    id: string;

    @ApiProperty()
    data: string;
}