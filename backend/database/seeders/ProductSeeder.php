<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use Illuminate\Support\Facades\File;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Read the JSON file
        $jsonPath = base_path('../products-100.json');
        
        if (!File::exists($jsonPath)) {
            $this->command->error('products-100.json file not found!');
            return;
        }

        $jsonContent = File::get($jsonPath);
        
        // Remove the first line "Generated 100 products"
        $lines = explode("\n", $jsonContent);
        array_shift($lines); // Remove first line
        $jsonContent = implode("\n", $lines);
        
        $products = json_decode($jsonContent, true);

        if (!$products) {
            $this->command->error('Failed to parse JSON!');
            return;
        }

        $this->command->info('Importing ' . count($products) . ' products...');

        foreach ($products as $product) {
            Product::create([
                'sku' => $product['id'],
                'name' => $product['name'],
                'category' => $product['category'],
                'subcategory' => $product['subcategory'],
                'price' => $product['price'],
                'original_price' => $product['originalPrice'],
                'description' => $product['description'],
                'images' => json_encode($product['images']),
                'sizes' => json_encode($product['sizes']),
                'colors' => json_encode($product['colors']),
                'stock' => $product['stock'],
                'featured' => $product['featured'],
                'rating' => $product['rating'],
                'reviews' => $product['reviews']
            ]);
        }

        $this->command->info('Successfully imported ' . count($products) . ' products!');
    }
}
