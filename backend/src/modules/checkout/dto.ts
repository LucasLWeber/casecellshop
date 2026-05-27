import { IsNumber, IsPositive, IsString } from 'class-validator';

export class CheckoutDto {
  @IsString()
  sku!: string;

  @IsNumber()
  @IsPositive()
  quantity!: number;
}
