import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  Logger,
  // UsePipes,
  // ValidationPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';
import { ApiKeyGuard } from 'src/api-key/api-key.guard';

@UseGuards(ApiKeyGuard)
@Controller('products')
export class ProductsController {
  private readonly logger = new Logger(ProductsController.name);
  constructor(private readonly productsService: ProductsService) {}
  @Get('/')
  getAllProducts() {
    this.logger.log('Getting all products');
    return this.productsService.getAllProducts();
  }
  @Get('/search')
  getProductByPrice(@Query('minPrice') minPrice: string) {
    return this.productsService.getProductByPrice(minPrice);
  }
  @Get('/:id')
  getProductById(@Param('id') id: string) {
    const response = this.productsService.getProductById(id);
    return response;
  }
  @Post('/')
  // @UsePipes(new ValidationPipe({ whitelist: true }))
  createProduct(@Body() CreateProductDto: CreateProductDto) {
    return this.productsService.createProduct(CreateProductDto);
  }

  @Patch('/:id')
  // @UsePipes(new ValidationPipe({ whitelist: true }))
  updateProduct(
    @Param('id') id: string,
    @Body() UpdateProductDto: UpdateProductDto,
  ) {
    return this.productsService.updateProduct(id, UpdateProductDto);
  }
  @HttpCode(204)
  @Delete('/:id')
  deleteProduct(@Param('id') id: string) {
    this.productsService.deleteProduct(id);
  }
}
