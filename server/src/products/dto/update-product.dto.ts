import { IsOptional, IsNumber, IsArray } from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  title?: string;

  @IsOptional()
  slug?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  stock?: number;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  category_id?: string;
}
