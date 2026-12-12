import { IsString, MinLength, MaxLength } from 'class-validator';

export class ParseBarangDto {
  @IsString()
  @MinLength(5)
  @MaxLength(1000)
  text: string;
}