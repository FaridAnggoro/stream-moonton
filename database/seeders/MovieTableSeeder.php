<?php

namespace Database\Seeders;

use App\Models\Movie;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MovieTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $movies = [
            [
                'name' => 'Transformers: Rise of The Beasts',
                'slug' => 'transformers-rise-of-the-beasts',
                'category' => 'Petualangan',
                'video_url' => 'https://www.youtube.com/watch?v=iUHAObplk4k&pp=ygUUdHJhaWxlciB0cmFuc2Zvcm1lcnM%3D',
                'thumbnail' => 'https://i.pinimg.com/originals/1c/eb/aa/1cebaa29395d24b220ddfb4978a7b81d.jpg',
                'rating' => 4.8,
                'is_featured' => 0,
            ],
            [
                'name' => 'Alchemy of Souls',
                'slug' => 'alchemy-of-souls',
                'category' => 'Fantasi',
                'video_url' => 'https://www.youtube.com/watch?v=ZDcC1VfDdyk&pp=ygUYdHJhaWxlciBhbGNoZW15IG9mIHNvdWxz',
                'thumbnail' => 'https://studio.mrngroup.co/storage/app/media/Prambors/Editorial/ALCHEMY%20OF%20SOULS-20220902113701.jpg?tr=w-600',
                'rating' => 4.8,
                'is_featured' => 1,
            ],
            [
                'name' => 'Queen of Tears',
                'slug' => 'queen-of-tears',
                'category' => 'Romance',
                'video_url' => 'https://www.youtube.com/watch?v=dv5rNLtlpMA&pp=ygUWdHJhaWxlciBxdWVlbiBvZiB0ZWFycw%3D%3D',
                'thumbnail' => 'https://afamilycdn.com/150157425591193600/2024/4/3/landscapeavatarcopy84628d194-063e-4345-8283-836f1c4c6268-1712112349695927661598-17121166634362061127817-1712140230951-17121402311051911457833.jpg',
                'rating' => 4.9,
                'is_featured' => 1,
            ],
        ];

        Movie::insert($movies);
    }
}
