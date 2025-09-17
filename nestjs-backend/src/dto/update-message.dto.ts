import { IsOptional, IsString } from "class-validator";

export class UpdateMessageDto {
    @IsString()
    @IsOptional()
    data?: string;
}