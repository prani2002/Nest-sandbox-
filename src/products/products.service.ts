import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dtos/create-product.dto';
import { randomUUID } from 'crypto';
import { UpdateProductDto } from './dtos/update-product.dto';

@Injectable()
export class ProductsService {
  private products = [
    {
      id: randomUUID(),
      name: 'Product 1',
      price: 100,
    },
    {
      id: randomUUID(),
      name: 'Product 2',
      price: 200,
    },
    {
      id: randomUUID(),
      name: 'Product 3',
      price: 300,
    },
  ];

  getAllProducts() {
    return this.products;
  }
  getProductById(id: string) {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
      // throw new HttpException(`Product with ID ${id} not found`, 404);
    }
    return product;
  }
  getProductByPrice(minPrice?: string) {
    const products = this.products.filter(
      (product) => product.price >= Number(minPrice),
    );
    if (products.length === 0) {
      throw new NotFoundException(
        `No products found with price greater than or equal to ${minPrice}`,
      );
    }
    return products;
  }
  createProduct(product: CreateProductDto) {
    const newProduct = {
      id: randomUUID(),
      ...product,
    };
    this.products.push(newProduct);
    return newProduct;
  }
  updateProduct(id: string, updateProductDto: UpdateProductDto) {
    const productToBeUpdated = this.products.find(
      (product) => product.id === id,
    );
    if (!productToBeUpdated) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    // this.products = this.products.map((product) => {
    //   if (product.id === id) {
    //     return { ...productToBeUpdated, ...updateProductDto };
    //   }
    //   return product;
    // });
    if (updateProductDto.name) {
      productToBeUpdated.name = updateProductDto.name;
    }
    if (updateProductDto.price) {
      productToBeUpdated.price = updateProductDto.price;
    }
    return this.products;
  }
  deleteProduct(id: string) {
    const productFound = this.products.find((product) => product.id === id);
    if (!productFound) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    this.products = this.products.filter((product) => product.id !== id);
  }
}
