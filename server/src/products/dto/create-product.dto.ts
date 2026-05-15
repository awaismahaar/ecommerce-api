import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUUID,
} from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  title!: string;

  @IsNotEmpty()
  slug!: string;

  @IsOptional()
  description?: string;

  @IsNumber()
  price!: number;

  @IsOptional()
  stock?: number;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsUUID()
  category_id!: string;
}
