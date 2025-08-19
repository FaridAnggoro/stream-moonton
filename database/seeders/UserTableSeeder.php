<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::create([
            'name' => 'admin',
            'email' => 'admin@moonton.com',
            'password' => bcrypt('password'),
        ]);

        // jadikan nama admin sebagai pengguna Admin
        $admin->assignRole('admin');
    }
}
