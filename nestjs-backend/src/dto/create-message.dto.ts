import { IsString } from "class-validator";

export class CreateMessageDto {
    @IsString()
    readonly data: string;
}