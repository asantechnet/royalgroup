<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\Vacancy;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RoyalGroupSampleProjectsJobsSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function (): void {
            $projects = [
                ['RG-SAMPLE-01', 'completed', '2025-01-01', '2025-06-30', ['Sample: Home solar installation', 'نمونه: نصب سیستم خورشیدی خانگی', 'بېلګه: د کور لمریز سیسټم نصب']],
                ['RG-SAMPLE-02', 'completed', '2025-03-01', '2025-09-30', ['Sample: Greenhouse construction', 'نمونه: ساخت گلخانه', 'بېلګه: د شنې خونې جوړول']],
                ['RG-SAMPLE-03', 'completed', '2025-05-01', '2025-11-30', ['Sample: Solar water pump installation', 'نمونه: نصب پمپ آب خورشیدی', 'بېلګه: د لمریز اوبو پمپ نصب']],
                ['RG-SAMPLE-04', 'ongoing', '2026-09-01', '2027-06-30', ['Sample: Business solar installation', 'نمونه: نصب سیستم خورشیدی تجارتی', 'بېلګه: د کاروبار لمریز سیسټم نصب']],
                ['RG-SAMPLE-05', 'ongoing', '2026-10-01', '2027-08-31', ['Sample: Greenhouse development', 'نمونه: ایجاد گلخانه', 'بېلګه: د شنې خونې جوړولو پروژه']],
                ['RG-SAMPLE-06', 'ongoing', '2026-11-01', '2027-09-30', ['Sample: Energy storage installation', 'نمونه: نصب سیستم ذخیره انرژی', 'بېلګه: د انرژۍ زېرمه کولو سیسټم نصب']],
            ];
            foreach ($projects as [$reference, $status, $start, $end, $titles]) {
                if (Project::query()->where('reference', $reference)->exists()) continue;
                $project = Project::create(['reference' => $reference, 'project_status' => $status, 'publication_status' => 'draft', 'start_date' => $start, 'end_date' => $end]);
                foreach (['en', 'fa', 'ps'] as $i => $locale) {
                    $project->translations()->create(['locale' => $locale, 'title' => $titles[$i], 'donor' => ['Sample client', 'مشتری نمونه', 'بېلګه‌ییز پېرودونکی'][$i]]);
                }
            }

            $jobs = [
                ['sample-solar-technician', ['Sample: Solar Technician', 'نمونه: تخنیکر سیستم خورشیدی', 'بېلګه: د لمریز سیسټم تخنیکر'], ['Assist with solar system installation and maintenance.', 'در نصب و نگهداری سیستم‌های خورشیدی همکاری کنید.', 'د لمریزو سیسټمونو په نصب او ساتنه کې مرسته وکړئ.']],
                ['sample-greenhouse-technician', ['Sample: Greenhouse Technician', 'نمونه: تخنیکر گلخانه', 'بېلګه: د شنې خونې تخنیکر'], ['Assist with greenhouse installation and maintenance.', 'در نصب و نگهداری گلخانه‌ها همکاری کنید.', 'د شنو خونو په جوړولو او ساتنه کې مرسته وکړئ.']],
                ['sample-sales-officer', ['Sample: Sales Officer', 'نمونه: مسئول فروش', 'بېلګه: د پلور مسئول'], ['Support customer enquiries and product sales.', 'به پرسش‌های مشتریان و فروش محصولات رسیدگی کنید.', 'د پېرودونکو پوښتنو او د محصولاتو په پلور کې مرسته وکړئ.']],
            ];
            foreach ($jobs as [$slug, $titles, $summaries]) {
                if (Vacancy::query()->where('slug', $slug)->exists()) continue;
                $job = Vacancy::create(['slug' => $slug, 'status' => 'draft', 'closing_date' => '2027-03-31']);
                foreach (['en', 'fa', 'ps'] as $i => $locale) {
                    $notice = ['Sample vacancy for demonstration; responsibilities, requirements and application details must be confirmed before publication.', 'این فرصت نمونه برای نمایش است؛ مسئولیت‌ها، شرایط و روش درخواست باید پیش از نشر تأیید شوند.', 'دا د ښودلو لپاره بېلګه‌ییزه دنده ده؛ مسؤلیتونه، شرایط او د غوښتنلیک معلومات باید له خپرېدو مخکې تایید شي.'][$i];
                    $job->translations()->create(['locale' => $locale, 'title' => $titles[$i], 'summary' => $summaries[$i], 'description' => ['type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $notice]]]]], 'department' => ['Sample department', 'بخش نمونه', 'بېلګه‌ییزه څانګه'][$i], 'employment_type' => ['Sample employment type', 'نوع استخدام نمونه', 'بېلګه‌ییز کاري ډول'][$i], 'location' => ['Kabul (sample)', 'کابل (نمونه)', 'کابل (بېلګه)'][$i]]);
                }
            }
        });
    }
}
