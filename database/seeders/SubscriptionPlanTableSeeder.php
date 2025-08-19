<?php

namespace Database\Seeders;

use App\Models\SubscriptionPlan;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SubscriptionPlanTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $subscriptionPlans = [
            [
                'name' => 'Basic',
                'price' => 300000,
                'active_period_in_months' => 3,
                'features' => json_encode([
                    'feature1', 'feature2'
                ]),
            ],
            [
                'name' => 'Premium',
                'price' => 500000,
                'active_period_in_months' => 6,
                'features' => json_encode([
                    'feature1', 'feature2', 'feature3', 'feature4'
                ]),
            ],
        ];

        // masukan ke database
        SubscriptionPlan::insert($subscriptionPlans);
    }
}
