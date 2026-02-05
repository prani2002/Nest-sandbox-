import {
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';
// import { CreateProductDto } from './create-product.dto';
// import { PartialType } from '@nestjs/mapped-types';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name: string;

  @IsOptional()
  @IsInt()
  @IsPositive()
  price: number;
}

// export class UpdateProductDto extends PartialType(CreateProductDto) {}
