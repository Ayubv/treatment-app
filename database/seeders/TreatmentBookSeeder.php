<?php

namespace Database\Seeders;

use App\Models\Disease;
use App\Models\TreatmentBook;
use Illuminate\Database\Seeder;

class TreatmentBookSeeder extends Seeder
{
    public function run(): void
    {
        $treatments = [
            // =========================================================================
            // 🦠 Viral Diseases (ভাইরাল রোগ)
            // =========================================================================
            'lumpy' => [
                [
                    'medicine_name' => 'Oxytetracycline (LA)',
                    'dosage' => '20 mg/kg IM',
                    'duration' => '5-7 days',
                    'instruction' => 'To control secondary bacterial infections. Keep in clean shed.'
                ],
                [
                    'medicine_name' => 'Meloxicam / Paracetamol',
                    'dosage' => '0.5 mg/kg IM / As per body weight',
                    'duration' => '3-5 days',
                    'instruction' => 'To reduce high fever and severe skin inflammation/pain.'
                ],
                [
                    'medicine_name' => 'Supportive Wound Care (Povidone-Iodine)',
                    'dosage' => 'Topical application',
                    'duration' => 'Until healed',
                    'instruction' => 'Apply on burst skin nodules to prevent secondary maggots or infections.'
                ]
            ],
            'fmd' => [
                [
                    'medicine_name' => 'Potassium Permanganate (KMno4) Wash',
                    'dosage' => '0.1% solution topical wash',
                    'duration' => '5-7 days',
                    'instruction' => 'Wash mouth, tongue, and hooves 2-3 times daily. Provide soft, cool feed.'
                ],
                [
                    'medicine_name' => 'Flunixin Meglumine',
                    'dosage' => '1.1-2.2 mg/kg IV/IM',
                    'duration' => '3 days',
                    'instruction' => 'Reduces severe mouth pain, fever, and lameness. Helps the animal to eat.'
                ],
                [
                    'medicine_name' => 'Fly Repellent Ointment',
                    'dosage' => 'Topical on hoof lesions',
                    'duration' => '7 days',
                    'instruction' => 'Apply on feet lesions after washing to prevent maggot infestation.'
                ]
            ],
            'bvd' => [
                [
                    'medicine_name' => 'Oral Rehydration Solution (ORS)',
                    'dosage' => '2-4 Liters orally',
                    'duration' => '3-5 days',
                    'instruction' => 'Critical to combat severe dehydration from watery diarrhea.'
                ],
                [
                    'medicine_name' => 'Sulfadimidine Injection / Bolus',
                    'dosage' => '100 mg/kg IV/IM or Orally',
                    'duration' => '3-5 days',
                    'instruction' => 'Controls secondary bacterial gut infections.'
                ]
            ],
            'afimeralfever' => [
                [
                    'medicine_name' => 'Flunixin Meglumine',
                    'dosage' => '1.1-2.2 mg/kg IV or IM',
                    'duration' => '1-3 days',
                    'instruction' => 'Anti-inflammatory and immediate fever reducer for 3-day sickness.'
                ],
                [
                    'medicine_name' => 'Calcium Borogluconate',
                    'dosage' => '250-500 ml IV slowly',
                    'duration' => 'Single dose',
                    'instruction' => 'Given if transient recumbency or severe muscle weakness occurs.'
                ]
            ],
            'leukosis' => [
                [
                    'medicine_name' => 'Supportive Care & High-Quality Nutrition',
                    'dosage' => 'As needed',
                    'duration' => 'Continuous',
                    'instruction' => 'No specific curative treatment available. Manage symptoms to reduce distress.'
                ]
            ],
            'bse' => [
                [
                    'medicine_name' => 'No Curative Treatment Available',
                    'dosage' => 'N/A',
                    'duration' => 'N/A',
                    'instruction' => 'Fatal prion disease. Humane euthanasia is recommended under state guidelines.'
                ]
            ],
            'ibr' => [
                [
                    'medicine_name' => 'Oxytetracycline / Ceftiofur',
                    'dosage' => 'As per veterinary body weight dose',
                    'duration' => '5 days',
                    'instruction' => 'To control severe secondary bacterial pneumonia and respiratory distress.'
                ],
                [
                    'medicine_name' => 'Bromhexine HCl (Expectorant)',
                    'dosage' => '0.5 mg/kg IM or Orally',
                    'duration' => '5 days',
                    'instruction' => 'Helps clear thick nasal discharge and facilitates easier breathing.'
                ]
            ],
            'rinderpest' => [
                [
                    'medicine_name' => 'Isolate & Strict Quarantine Protocols',
                    'dosage' => 'N/A',
                    'duration' => 'N/A',
                    'instruction' => 'Historically globally eradicated. Report immediately to authorities if suspected.'
                ]
            ],

            // =========================================================================
            // 🧫 Bacterial Diseases (ব্যাকটেরিয়াজনিত রোগ)
            // =========================================================================
            'anthrax' => [
                [
                    'medicine_name' => 'Penicillin G (High Dose)',
                    'dosage' => '22,000 IU/kg IM',
                    'duration' => '5 days',
                    'instruction' => 'Start immediately in early stages. Do not open the carcass if dead.'
                ],
                [
                    'medicine_name' => 'Oxytetracycline',
                    'dosage' => '10 mg/kg IM',
                    'duration' => '5 days',
                    'instruction' => 'Effective alternative if Penicillin is unavailable.'
                ]
            ],
            'bq' => [
                [
                    'medicine_name' => 'Penicillin G / Procaine Penicillin',
                    'dosage' => '22,000 IU/kg IM',
                    'duration' => '5-7 days',
                    'instruction' => 'Administer immediately. Inject high doses around the site of muscle swelling.'
                ],
                [
                    'medicine_name' => 'NSAID (Flunixin Meglumine)',
                    'dosage' => '1.1-2.2 mg/kg IM',
                    'duration' => '3 days',
                    'instruction' => 'To reduce toxic shock, severe muscle pain, and high fever.'
                ]
            ],
            'blackleg' => [
                [
                    'medicine_name' => 'Crystalline Penicillin',
                    'dosage' => 'High dose veterinary prescription',
                    'duration' => '5 days',
                    'instruction' => 'Early aggressive antibiotic therapy is mandatory to prevent sudden death.'
                ]
            ],
            'brucellosis' => [
                [
                    'medicine_name' => 'Oxytetracycline + Streptomycin',
                    'dosage' => 'Standard veterinary dual-therapy IM',
                    'duration' => '7 days',
                    'instruction' => 'Reduces shedding and secondary complications. No absolute cure.'
                ],
                [
                    'medicine_name' => 'Strict Biosecurity & Proper Disposal',
                    'dosage' => 'N/A',
                    'duration' => 'Continuous',
                    'instruction' => 'Burn or deeply bury aborted fetus and placenta using protective gloves.'
                ]
            ],
            'tuberculosis' => [
                [
                    'medicine_name' => 'No Recommended Curative Drug',
                    'dosage' => 'N/A',
                    'duration' => 'N/A',
                    'instruction' => 'Treatment is not recommended due to public health/zoonotic risks. Follow test & cull.'
                ]
            ],
            'mastitis' => [
                [
                    'medicine_name' => 'Cloxacillin / Amoxicillin Intramammary Infusion',
                    'dosage' => '1 tube per affected quarter',
                    'duration' => '3-5 days',
                    'instruction' => 'Strip out infected milk completely, clean teat with spirit before infusion.'
                ],
                [
                    'medicine_name' => 'Intramuscular Broad Spectrum Antibiotic',
                    'dosage' => 'As per vet directed body weight',
                    'duration' => '3-5 days',
                    'instruction' => 'Required if systemic signs (fever, loss of appetite) are present.'
                ],
                [
                    'medicine_name' => 'Meloxicam Injection',
                    'dosage' => '0.5 mg/kg IM',
                    'duration' => '2-3 days',
                    'instruction' => 'Reduces severe udder swelling, hardness, and acute pain.'
                ]
            ],
            'johnes' => [
                [
                    'medicine_name' => 'Supportive Mineral Feed & Electrolytes',
                    'dosage' => 'As directed',
                    'duration' => 'Long-term',
                    'instruction' => 'No definitive cure. Keep animal isolated and optimize nutrition to reduce wasting.'
                ]
            ],
            'leptospirosis' => [
                [
                    'medicine_name' => 'Dihydrostreptomycin / Oxytetracycline',
                    'dosage' => '25 mg/kg IM / 20 mg/kg IM',
                    'duration' => '3-5 days',
                    'instruction' => 'Clears leptospiremia and stops the shedding of bacteria via urine.'
                ],
                [
                    'medicine_name' => 'Fluid Therapy & Vitamin B-Complex',
                    'dosage' => 'IV/Orally as needed',
                    'duration' => '5 days',
                    'instruction' => 'Supports kidney/liver function and addresses anemia/jaundice.'
                ]
            ],

            // =========================================================================
            // 🪱 Parasitic Diseases (পরজীবী রোগ)
            // =========================================================================
            'coccidiosis' => [
                [
                    'medicine_name' => 'Amprolium Powder / Liquid',
                    'dosage' => '10-20 mg/kg Orally',
                    'duration' => '5-7 days',
                    'instruction' => 'First-line therapy to clear Eimeria parasites from the gut wall.'
                ],
                [
                    'medicine_name' => 'Sulfadimidine Orally',
                    'dosage' => '100 mg/kg body weight',
                    'duration' => '5 days',
                    'instruction' => 'Excellent anticoccidial antibiotic choice to halt bloody dysentery.'
                ]
            ],
            'babesiosis' => [
                [
                    'medicine_name' => 'Imidocarb Dipropionate',
                    'dosage' => '1.2-3.0 mg/kg Subcutaneous/Deep IM',
                    'duration' => '1-2 doses (48hr interval)',
                    'instruction' => 'Specific protozoal clearant. Monitor for cholinergic side effects.'
                ],
                [
                    'medicine_name' => 'Diminazene Aceturate',
                    'dosage' => '3.5-5.0 mg/kg Deep IM',
                    'duration' => 'Single dose',
                    'instruction' => 'Alternative anti-protozoal drug. Ensure strict dosage accuracy.'
                ],
                [
                    'medicine_name' => 'Vitamin B12 & Iron Supplements',
                    'dosage' => 'As directed IM',
                    'duration' => '5-7 days',
                    'instruction' => 'Essential to boost RBC synthesis after redwater-induced hemolysis.'
                ]
            ],
            'theileriosis' => [
                [
                    'medicine_name' => 'Buparvaquone',
                    'dosage' => '2.5 mg/kg IM',
                    'duration' => 'Single dose (repeat after 48h if severe)',
                    'instruction' => 'Highly effective specific drug against corporate/Theileria stages.'
                ],
                [
                    'medicine_name' => 'Oxytetracycline Injection',
                    'dosage' => '10-20 mg/kg IM',
                    'duration' => '3-5 days',
                    'instruction' => 'Used concurrently with Buparvaquone to suppress tick-borne agents.'
                ]
            ],
            'trypanosomiasis' => [
                [
                    'medicine_name' => 'Isometamidium Chloride',
                    'dosage' => '0.5-1.0 mg/kg Deep IM',
                    'duration' => 'Single curative dose',
                    'instruction' => 'Specific remedy for Surra/Nagana disease. Inject deeply to avoid tissue necrosis.'
                ],
                [
                    'medicine_name' => 'Diminazene Aceturate',
                    'dosage' => '3.5-7.0 mg/kg IM',
                    'duration' => 'Single dose',
                    'instruction' => 'Effective therapeutic alternative for Trypanosoma parasitemia.'
                ]
            ],

            // =========================================================================
            // ⚡ Metabolic Diseases (মেটাবলিক রোগ)
            // =========================================================================
            'milkfever' => [
                [
                    'medicine_name' => 'Calcium Borogluconate (25%)',
                    'dosage' => '400-500 ml (Half slow IV, Half SC)',
                    'duration' => 'Single treatment',
                    'instruction' => 'Warm solution to body temp. Monitor heart rate during slow IV administration.'
                ]
            ],
            'ketosis' => [
                [
                    'medicine_name' => 'Dextrose (50%) Injection',
                    'dosage' => '500 ml IV',
                    'duration' => '1-2 days',
                    'instruction' => 'Provides immediate blood glucose spike to correct energy deficiency.'
                ],
                [
                    'medicine_name' => 'Propylene Glycol',
                    'dosage' => '250-300 ml Orally twice daily on Day 1, then 150 ml',
                    'duration' => '3-5 days',
                    'instruction' => 'Acts as a glucose precursor to naturally reverse negative energy balance.'
                ]
            ],
            'hypocalcemia' => [
                [
                    'medicine_name' => 'CBG / Combined Calcium-Magnesium-Phosphorus IV',
                    'dosage' => '450 ml slow IV',
                    'duration' => 'As directed',
                    'instruction' => 'Administer immediately if the animal shows signs of staggering or recumbency.'
                ]
            ],
            'grass_tetany' => [
                [
                    'medicine_name' => 'Magnesium Sulfate + Calcium Borogluconate Solution',
                    'dosage' => '200-400 ml slow IV / SC',
                    'duration' => 'Single emergency dose',
                    'instruction' => 'Handle animal quietly. Sudden sounds can trigger violent tetanic convulsions.'
                ]
            ],
            'acidosis' => [
                [
                    'medicine_name' => 'Sodium Bicarbonate Orally',
                    'dosage' => '100-200 g dissolved in water',
                    'duration' => '1-2 days',
                    'instruction' => 'Neutralizes low rumen pH caused by sudden ingestion of excess grain.'
                ],
                [
                    'medicine_name' => 'Rumen Buffers / Antacids',
                    'dosage' => 'As directed via oral drench',
                    'duration' => '2 days',
                    'instruction' => 'Helps restore dynamic microbial action and physiological rumen motility.'
                ]
            ],
            'alkalosis' => [
                [
                    'medicine_name' => 'Diluted Vinegar / Acetic Acid (5%)',
                    'dosage' => '0.5-1.0 Liter orally drench',
                    'duration' => 'Single dose',
                    'instruction' => 'Lowers elevated high rumen pH to safe levels.'
                ]
            ],
            'fatty_liver' => [
                [
                    'medicine_name' => 'Choline Chloride / Liver Tonics',
                    'dosage' => 'As prescribed orally/IM',
                    'duration' => '7-14 days',
                    'instruction' => 'Supports fat mobilization out of hepatic tissues post-calving.'
                ]
            ],
            'downer_cow' => [
                [
                    'medicine_name' => 'Frequent Turning & Deep Bedding',
                    'dosage' => 'N/A',
                    'duration' => 'Continuous',
                    'instruction' => 'Turn the animal from side to side every 4-6 hours to prevent ischemic muscle damage.'
                ]
            ],

            // =========================================================================
            // ☠️ Toxicological Diseases (বিষক্রিয়াজনিত রোগ)
            // =========================================================================
            'nitrate_poisoning' => [
                [
                    'medicine_name' => 'Methylene Blue (1%-2%)',
                    'dosage' => '4-22 mg/kg via very slow IV',
                    'duration' => 'Single urgent dose',
                    'instruction' => 'Specific antidote to convert chocolate-colored methemoglobin back to functioning hemoglobin.'
                ]
            ],
            'urea_poisoning' => [
                [
                    'medicine_name' => 'Vinegar (5% Acetic Acid) + Cold Water',
                    'dosage' => '2-4 Liters orally drench',
                    'duration' => 'Immediate emergency dose',
                    'instruction' => 'Neutralizes free ammonia production in the rumen. Administer immediately.'
                ]
            ],
            'lead_poisoning' => [
                [
                    'medicine_name' => 'Calcium EDTA (Calcium Disodium Edetate)',
                    'dosage' => '60-75 mg/kg IV slowly divided daily',
                    'duration' => '3-5 days',
                    'instruction' => 'Heavy metal chelating agent to extract lead out of tissues safely.'
                ],
                [
                    'medicine_name' => 'Magnesium Sulfate (Epsom Salt)',
                    'dosage' => '250-500 g orally',
                    'duration' => 'Single dose',
                    'instruction' => 'Precipitates soluble lead into insoluble lead sulfate within the digestive tract.'
                ]
            ],
            'pesticide_poisoning' => [
                [
                    'medicine_name' => 'Atropine Sulfate',
                    'dosage' => '0.5 mg/kg (1/3rd IV slowly, 2/3rd SC)',
                    'duration' => 'Repeat every 2-4 hours as needed',
                    'instruction' => 'Specific antidote for Organophosphate poisoning. Repeat until pupils dilate.'
                ],
                [
                    'medicine_name' => 'Activated Charcoal Powder',
                    'dosage' => '1-3 g/kg orally in water slurry',
                    'duration' => 'Single or repeat',
                    'instruction' => 'Binds unabsorbed pesticides remaining inside the gastrointestinal system.'
                ]
            ],
            'plant_toxicity' => [
                [
                    'medicine_name' => 'Activated Charcoal + Supportive IV Fluids',
                    'dosage' => 'As directed by weight',
                    'duration' => '2-3 days',
                    'instruction' => 'Flushes systemic phytotoxins out of circulation and protects liver/kidneys.'
                ]
            ],


            //Reproductive Diseases 

            'ovarian_cysts' => [
                'Hormonal therapy using GnRH (Gonadotropin-releasing hormone) injection to induce ovulation (ওভুলেশন ঘটানোর জন্য GnRH হরমোন ইনজেকশন)',
                'hCG treatment to stimulate luteinizing hormone activity (LH কার্যকারিতা বাড়াতে hCG ইনজেকশন ব্যবহার)',
                'Progesterone-based therapy in some chronic cases (দীর্ঘস্থায়ী ক্ষেত্রে প্রোজেস্টেরন থেরাপি)',
                'Manual rectal massage in early cases under veterinary supervision (প্রাথমিক অবস্থায় ভেটেরিনারির তত্ত্বাবধানে রেক্টাল ম্যাসাজ)',
                'Ovarian cyst aspiration or drainage (সিস্ট থেকে তরল বের করা বা ড্রেনেজ করা)',
                'Correcting nutritional deficiencies (বিশেষ করে energy and mineral balance ঠিক করা)',
                'Improving body condition score (গাভীর শরীরের অবস্থা উন্নত করা)',
                'Balanced feeding with adequate protein and energy (সুষম খাদ্য ও পর্যাপ্ত শক্তি ও প্রোটিন প্রদান)',
                'Reducing stress and improving management conditions (স্ট্রেস কমানো ও খামারের ব্যবস্থাপনা উন্নত করা)',
                'Regular veterinary monitoring and follow-up (নিয়মিত ভেটেরিনারি পর্যবেক্ষণ ও ফলোআপ)',
            ],

            'anestrus' => [
                'Improve nutrition with balanced energy, protein, vitamins and minerals (সুষম খাদ্য, শক্তি, প্রোটিন, ভিটামিন ও মিনারেল সরবরাহ)',
                'Use mineral mixture containing phosphorus, calcium, zinc and selenium (ফসফরাস, ক্যালসিয়াম, জিঙ্ক ও সেলেনিয়াম সমৃদ্ধ মিনারেল মিশ্রণ ব্যবহার)',
                'GnRH hormone injection to stimulate ovarian activity (ডিম্বাশয়ের কার্যক্রম সক্রিয় করতে GnRH ইনজেকশন)',
                'hCG or PGF2α therapy depending on ovarian condition (অবস্থার উপর ভিত্তি করে hCG বা PGF2α থেরাপি)',
                'Treat underlying uterine infections if present (জরায়ুর সংক্রমণ থাকলে তার চিকিৎসা করা)',
                'Deworming to remove internal parasites (কৃমিনাশক চিকিৎসা প্রদান)',
                'Improve body condition score through proper feeding (সঠিক খাদ্যের মাধ্যমে শারীরিক অবস্থা উন্নত করা)',
                'Reduce stress and improve housing management (স্ট্রেস কমানো ও খামারের ব্যবস্থাপনা উন্নত করা)',
                'Regular heat detection and observation (নিয়মিত হিট পর্যবেক্ষণ করা)',
                'Veterinary examination and hormonal assessment (ভেটেরিনারি পরীক্ষা ও হরমোন মূল্যায়ন)',
            ],
            'silent_heat' => [
                'Improve nutritional balance with energy, protein, vitamins and minerals (সুষম খাদ্য, শক্তি, প্রোটিন, ভিটামিন ও মিনারেল সরবরাহ)',
                'Provide mineral mixture containing phosphorus, calcium, zinc and selenium (ফসফরাস, ক্যালসিয়াম, জিঙ্ক ও সেলেনিয়াম সমৃদ্ধ মিনারেল মিশ্রণ ব্যবহার)',
                'GnRH injection to stimulate ovarian follicle development (ডিম্বাশয়ের ফলিকল উন্নত করতে GnRH ইনজেকশন)',
                'hCG therapy to induce ovulation in silent estrus cases (নীরব হিটে ওভুলেশন ঘটাতে hCG থেরাপি)',
                'PGF2α treatment if corpus luteum is present (CL থাকলে PGF2α ইনজেকশন ব্যবহার)',
                'Improve heat detection using teaser bull or visual observation (টিজার ষাঁড় বা পর্যবেক্ষণের মাধ্যমে হিট শনাক্তকরণ উন্নত করা)',
                'Reduce stress and improve housing and management conditions (স্ট্রেস কমানো ও খামারের পরিবেশ উন্নত করা)',
                'Regular veterinary reproductive examination (নিয়মিত ভেটেরিনারি প্রজনন পরীক্ষা)',
                'Correct postpartum reproductive disorders if present (প্রসব-পরবর্তী প্রজনন সমস্যা থাকলে তা ঠিক করা)',
                'Timely artificial insemination based on hormonal monitoring (হরমোন পর্যবেক্ষণের ভিত্তিতে সময়মতো ইনসেমিনেশন করা)',
            ],
            'repeat_breeding' => [
                'Improve overall nutrition with balanced energy, protein, vitamins and minerals (সুষম খাদ্য, শক্তি, প্রোটিন, ভিটামিন ও মিনারেল সরবরাহ)',
                'Provide mineral mixture containing phosphorus, calcium, zinc and selenium (ফসফরাস, ক্যালসিয়াম, জিঙ্ক ও সেলেনিয়াম সমৃদ্ধ মিনারেল মিশ্রণ ব্যবহার)',
                'Treat uterine infections such as endometritis if present (জরায়ুর সংক্রমণ থাকলে তার চিকিৎসা করা)',
                'Correct timing of artificial insemination based on proper heat detection (সঠিক হিট শনাক্ত করে ঠিক সময়ে ইনসেমিনেশন করা)',
                'Use high-quality semen from fertile bulls (উচ্চ মানের ষাঁড়ের সিমেন ব্যবহার করা)',
                'Hormonal therapy such as GnRH or hCG to improve ovulation (ওভুলেশন উন্নত করতে GnRH বা hCG হরমোন থেরাপি)',
                'Use PGF2α in cases of luteal dysfunction (লুটিয়াল সমস্যা থাকলে PGF2α ব্যবহার করা)',
                'Check and correct uterine health through veterinary examination (ভেটেরিনারি পরীক্ষার মাধ্যমে জরায়ুর স্বাস্থ্য পরীক্ষা ও চিকিৎসা করা)',
                'Reduce stress and improve housing and environmental conditions (স্ট্রেস কমানো ও পরিবেশ উন্নত করা)',
                'Regular reproductive monitoring and follow-up (নিয়মিত প্রজনন পর্যবেক্ষণ ও ফলোআপ করা)',
            ],

            'endometritis' => [
                'Intrauterine antibiotic therapy (জরায়ুর ভিতরে অ্যান্টিবায়োটিক ব্যবহার)',
                'Systemic antibiotic treatment based on severity (অবস্থার তীব্রতা অনুযায়ী সিস্টেমিক অ্যান্টিবায়োটিক চিকিৎসা)',
                'Uterine lavage or flushing with sterile saline or antiseptic solution (স্টেরাইল স্যালাইন বা অ্যান্টিসেপটিক দিয়ে জরায়ু পরিষ্কার করা)',
                'PGF2α injection to help uterine contraction and clearance (জরায়ুর সংকোচন বাড়িয়ে পরিষ্কার করতে PGF2α ইনজেকশন)',
                'Improving hygiene during and after calving (প্রসবের সময় ও পরে পরিষ্কার-পরিচ্ছন্নতা বজায় রাখা)',
                'Proper drainage of uterine discharge (জরায়ুর স্রাব বের হতে সহায়তা করা)',
                'Nutritional support with vitamins and minerals (ভিটামিন ও মিনারেল সাপোর্ট প্রদান)',
                'Anti-inflammatory drugs to reduce swelling and pain (ব্যথা ও প্রদাহ কমাতে ওষুধ ব্যবহার)',
                'Regular veterinary examination and follow-up (নিয়মিত ভেটেরিনারি পরীক্ষা ও ফলোআপ)',
                'Correcting underlying reproductive issues such as retained placenta (রিটেইনড প্লাসেন্টা থাকলে তার চিকিৎসা করা)',
            ],

            'retained_placenta' => [
                'Manual removal of placenta only by a qualified veterinarian (প্রশিক্ষিত ভেটেরিনারির মাধ্যমে হাতে ফুল অপসারণ)',
                'Uterine lavage with sterile saline or antiseptic solution (স্টেরাইল স্যালাইন বা অ্যান্টিসেপটিক দিয়ে জরায়ু ধোয়া)',
                'Oxytocin injection to stimulate uterine contraction (জরায়ুর সংকোচন বাড়াতে অক্সিটোসিন ইনজেকশন)',
                'PGF2α injection to help uterine involution (জরায়ু স্বাভাবিক অবস্থায় ফিরিয়ে আনতে PGF2α ইনজেকশন)',
                'Broad-spectrum antibiotics to prevent uterine infection (সংক্রমণ প্রতিরোধে অ্যান্টিবায়োটিক ব্যবহার)',
                'Anti-inflammatory drugs to reduce pain and swelling (ব্যথা ও প্রদাহ কমাতে ওষুধ)',
                'Proper hygiene and cleanliness during postpartum period (প্রসব পরবর্তী সময়ে পরিষ্কার-পরিচ্ছন্নতা বজায় রাখা)',
                'Calcium and mineral supplementation if deficiency is present (ক্যালসিয়াম ও মিনারেল ঘাটতি থাকলে সাপ্লিমেন্ট প্রদান)',
                'Supportive therapy with fluids and energy supplements (শক্তি ও তরল সাপোর্ট প্রদান)',
                'Regular veterinary monitoring to prevent complications like metritis (মেট্রাইটিস প্রতিরোধে নিয়মিত ভেটেরিনারি পর্যবেক্ষণ)',
            ],

            'abortion' => [
                'Isolate the affected animal to prevent spread of infectious agents (সংক্রমণ ছড়ানো রোধে আক্রান্ত গাভীকে আলাদা রাখা)',
                'Immediate veterinary examination to identify cause (কারণ নির্ণয়ের জন্য দ্রুত ভেটেরিনারি পরীক্ষা)',
                'Antibiotic therapy if bacterial infection is suspected (ব্যাকটেরিয়াল সংক্রমণ থাকলে অ্যান্টিবায়োটিক চিকিৎসা)',
                'Anti-inflammatory drugs to reduce fever and inflammation (জ্বর ও প্রদাহ কমাতে ওষুধ ব্যবহার)',
                'Uterine lavage with sterile solution if necessary (প্রয়োজনে স্টেরাইল সলিউশন দিয়ে জরায়ু পরিষ্কার করা)',
                'Supportive therapy with fluids and electrolytes (তরল ও ইলেক্ট্রোলাইট সাপোর্ট প্রদান)',
                'Proper disposal of aborted fetus and placenta (গর্ভপাত হওয়া ভ্রূণ ও প্লাসেন্টা সঠিকভাবে নিষ্পত্তি করা)',
                'Improved hygiene and sanitation in housing area (খামারের পরিবেশ ও পরিষ্কার-পরিচ্ছন্নতা উন্নত করা)',
                'Nutritional support with vitamins and minerals (ভিটামিন ও মিনারেল সাপোর্ট প্রদান)',
                'Vaccination and prevention of infectious abortion diseases (সংক্রামক গর্ভপাত প্রতিরোধে টিকা প্রদান)',
            ],

            'mummified_fetus' => [
                'Hormonal therapy using PGF2α to induce luteolysis and expulsion (লুটিয়াম ভেঙে ভ্রূণ বের করতে PGF2α ইনজেকশন)',
                'Estrogen therapy in some cases to stimulate uterine contraction (কিছু ক্ষেত্রে জরায়ুর সংকোচন বাড়াতে ইস্ট্রোজেন থেরাপি)',
                'Manual removal only under veterinary supervision if necessary (প্রয়োজনে ভেটেরিনারির তত্ত্বাবধানে হাতে অপসারণ)',
                'Monitoring of reproductive tract condition by rectal examination or ultrasound (আল্ট্রাসাউন্ড বা রেক্টাল পরীক্ষার মাধ্যমে পর্যবেক্ষণ)',
                'Maintain good uterine hygiene after treatment (চিকিৎসার পর জরায়ুর পরিষ্কার-পরিচ্ছন্নতা বজায় রাখা)',
                'Antibiotic therapy to prevent secondary infection (দ্বিতীয় সংক্রমণ প্রতিরোধে অ্যান্টিবায়োটিক ব্যবহার)',
                'Supportive care with vitamins and minerals (ভিটামিন ও মিনারেল সাপোর্ট প্রদান)',
                'Regular veterinary follow-up until complete recovery (পুরোপুরি সুস্থ হওয়া পর্যন্ত নিয়মিত ভেটেরিনারি ফলোআপ)',
                'Correct underlying hormonal imbalance if present (হরমোনজনিত সমস্যা থাকলে তা ঠিক করা)',
                'Future breeding management planning after recovery (সুস্থ হওয়ার পর পুনরায় প্রজননের পরিকল্পনা করা)',
            ],

            'dystocia' => [
                'Immediate veterinary assistance for safe delivery (দ্রুত ভেটেরিনারি সহায়তা নেওয়া)',
                'Manual assistance for calf delivery under proper hygiene (পরিষ্কার-পরিচ্ছন্ন অবস্থায় হাতে বাচ্চা প্রসবে সহায়তা)',
                'Correction of fetal malposition before extraction (ভ্রূণের ভুল অবস্থান ঠিক করে বের করা)',
                'Use of lubricant to reduce birth canal injury (জন্মনালীতে ক্ষতি কমাতে লুব্রিকেন্ট ব্যবহার)',
                'Episiotomy or controlled surgical intervention if required (প্রয়োজনে নিয়ন্ত্রিত সার্জিক্যাল কাট)',
                'Caesarean section in severe obstruction cases (গুরুতর অবস্থায় সিজারিয়ান অপারেশন)',
                'Calcium and energy supplementation to improve uterine contractions (জরায়ুর সংকোচন বাড়াতে ক্যালসিয়াম ও শক্তি সাপ্লিমেন্ট)',
                'Pain relief and anti-inflammatory drugs after delivery (প্রসবের পর ব্যথা ও প্রদাহ কমানোর ওষুধ)',
                'Antibiotic therapy to prevent postpartum infection (প্রসব-পরবর্তী সংক্রমণ প্রতিরোধে অ্যান্টিবায়োটিক)',
                'Post-calving monitoring for complications like uterine injury or infection (প্রসবের পর জটিলতা পর্যবেক্ষণ করা)',
            ],

            'pregnancy_toxemia' => [
                'Immediate energy supplementation with glucose or dextrose IV (গ্লুকোজ/ডেক্সট্রোজ শিরার মাধ্যমে দ্রুত শক্তি প্রদান)',
                'Oral propylene glycol administration to reduce ketone bodies (কিটোন কমাতে প্রোপিলিন গ্লাইকোল খাওয়ানো)',
                'Balanced high-energy diet with adequate carbohydrates (উচ্চ শক্তিসম্পন্ন সুষম খাদ্য প্রদান)',
                'Frequent small feeding instead of large meals (একবারে বেশি না দিয়ে অল্প অল্প করে বারবার খাওয়ানো)',
                'Calcium and vitamin supplementation (ক্যালসিয়াম ও ভিটামিন সাপ্লিমেন্ট প্রদান)',
                'Fluid therapy with electrolytes in dehydrated animals (পানিশূন্যতা থাকলে স্যালাইন ও ইলেক্ট্রোলাইট থেরাপি)',
                'Corticosteroid therapy in severe cases under veterinary supervision (গুরুতর ক্ষেত্রে ভেটেরিনারি তত্ত্বাবধানে স্টেরয়েড ব্যবহার)',
                'Induction of parturition if near term (প্রসবের সময় কাছাকাছি হলে প্রসব করানো)',
                'Improve body condition management to prevent fat mobilization (অতিরিক্ত চর্বি ভাঙা কমাতে শরীরের অবস্থা নিয়ন্ত্রণ)',
                'Regular monitoring of ketone levels and veterinary follow-up (কিটোন লেভেল ও ভেটেরিনারি পর্যবেক্ষণ নিয়মিত করা)',
            ],

            'uterine_prolapse' => [
                'Immediate veterinary intervention (দ্রুত ভেটেরিনারি সহায়তা নেওয়া)',
                'Clean the prolapsed uterus with sterile saline or antiseptic solution (বের হওয়া জরায়ু স্টেরাইল স্যালাইন দিয়ে পরিষ্কার করা)',
                'Reduce swelling using sugar or hypertonic solutions (চিনি বা হাইপারটনিক সলিউশন দিয়ে ফোলা কমানো)',
                'Careful repositioning of uterus back into the abdominal cavity (সাবধানে জরায়ু আবার ভেতরে স্থাপন করা)',
                'Epidural anesthesia to reduce straining during replacement (চাপ কমাতে এপিডুরাল অ্যানেসথেসিয়া ব্যবহার)',
                'Uterine suturing (Bühner stitch) to prevent re-prolapse if needed (পুনরায় বের হওয়া রোধে সেলাই করা)',
                'Calcium therapy to improve uterine muscle tone (জরায়ুর টোন বাড়াতে ক্যালসিয়াম থেরাপি)',
                'Antibiotic therapy to prevent infection (সংক্রমণ প্রতিরোধে অ্যান্টিবায়োটিক ব্যবহার)',
                'Anti-inflammatory drugs for pain and swelling (ব্যথা ও প্রদাহ কমাতে ওষুধ)',
                'Post-treatment monitoring and proper bedding management (চিকিৎসার পর পর্যবেক্ষণ ও পরিষ্কার বিছানা নিশ্চিত করা)',
            ],


            'vaginal_prolapse' => [
                'Immediate veterinary examination and stabilization (দ্রুত ভেটেরিনারি পরীক্ষা ও স্থিতিশীল করা)',
                'Clean the prolapsed vaginal tissue with sterile saline or antiseptic solution (বের হওয়া যোনিপথ স্টেরাইল স্যালাইন দিয়ে পরিষ্কার করা)',
                'Reduce swelling using sugar or hypertonic solution (চিনি বা হাইপারটনিক সলিউশন দিয়ে ফোলা কমানো)',
                'Careful repositioning of the vaginal tissue back into normal position (সাবধানে যোনিপথ আবার স্বাভাবিক অবস্থায় ফিরিয়ে আনা)',
                'Epidural anesthesia to prevent straining during correction (চাপ কমাতে এপিডুরাল অ্যানেসথেসিয়া ব্যবহার)',
                'Vulvar retention sutures (Bühner or similar stitch) to prevent recurrence (পুনরায় বের হওয়া রোধে সেলাই করা)',
                'Calcium and mineral therapy to improve muscle tone (মাংসপেশির শক্তি বাড়াতে ক্যালসিয়াম ও মিনারেল থেরাপি)',
                'Anti-inflammatory drugs to reduce pain and swelling (ব্যথা ও প্রদাহ কমাতে ওষুধ)',
                'Antibiotic therapy to prevent secondary infection (দ্বিতীয় সংক্রমণ প্রতিরোধে অ্যান্টিবায়োটিক)',
                'Proper bedding and reduced physical stress after treatment (চিকিৎসার পর পরিষ্কার বিছানা ও চাপ কমানো)',
            ],

        ];

        foreach ($treatments as $slug => $records) {
            $disease = Disease::where('slug', $slug)->first();

            if (!$disease) {
                continue;
            }

            foreach ($records as $treatment) {
                TreatmentBook::updateOrCreate(
                    [
                        'disease_id'    => $disease->id,
                        'medicine_name' => $treatment['medicine_name'],
                    ],
                    [
                        'dosage'      => $treatment['dosage'],
                        'duration'    => $treatment['duration'],
                        'instruction' => $treatment['instruction'],
                    ]
                );
            }
        }
    }
}
