<?php

namespace Database\Seeders;

use App\Models\Disease;
use App\Models\Symptom;
use Illuminate\Database\Seeder;

class SymptomSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            // =========================================================================
            //  Viral Diseases (ভাইরাল রোগ)
            // =========================================================================
            'lumpy' => [
                'High fever (উচ্চ জ্বর)',
                'Skin nodules all over body (সারা শরীরে চামড়ার গুটি / নডিউল দেখা যায়)',
                'Loss of appetite (খাবারে অনীহা / ক্ষুধামন্দা)',
                'Swollen lymph nodes (লিম্ফ নোড ফুলে যাওয়া / গ্ল্যান্ড ফোলা)',
                'Nasal and ocular discharge (নাক ও চোখ দিয়ে তরল পড়া)',
            ],
            'fmd' => [
                'Blisters in mouth, tongue, and hooves (মুখে, জিহ্বায় এবং খুরে ফোসকা পড়া)',
                'Excessive salivation / ropy drooling (অতিরিক্ত লালা ঝরা)',
                'Lameness (খোঁড়ানো / হাঁটতে কষ্ট)',
                'High fever (উচ্চ জ্বর)',
                'Sudden drop in milk yield (হঠাৎ দুধ উৎপাদন কমে যাওয়া)',
            ],
            'bvd' => [
                'Fever (জ্বর)',
                'Diarrhea / loose stool (পাতলা পায়খানা / ডায়রিয়া)',
                'Oral ulcers and erosions (মুখে ঘা / আলসার)',
                'Nasal discharge and coughing (নাক দিয়ে স্রাব পড়া এবং কাশি)',
                'Abortion in pregnant cows (গর্ভবতী গাভীর গর্ভপাত)',
                'Rapid weight loss and dehydration (দ্রুত ওজন হ্রাস ও পানিশূন্যতা)',
            ],
            'afimeralfever' => [
                'High body temperature (১০৩–১০৬°F / 39.5–41°C)',
                'Loss of appetite (খাবারে অনীহা / ক্ষুধামন্দা)',
                'Severe stiffness and lameness (তীব্র অবশভাব ও খোঁড়ানো)',
                'Reduced milk production (দুধ কমে যাওয়া)',
                'Rapid breathing (দ্রুত শ্বাস-প্রশ্বাস)',
                'Shivering or muscle tremors (কাঁপুনি বা পেশীর কম্পন)',
            ],
            'leukosis' => [
                'Enlarged lymph nodes (লিম্ফ নোড/গ্ল্যান্ড ফুলে যাওয়া)',
                'Progressive weight loss (ধীরে ধীরে ওজন কমে যাওয়া)',
                'Weakness and lethargy (দুর্বলতা ও অবসাদ / নিস্তেজতা)',
                'Loss of appetite (ক্ষুধামন্দা / খাবারে অনীহা)',
                'Exophthalmos / bulging eyes (চোখ বের হয়ে আসা বা ফুলে যাওয়া)',
            ],
            'bse' => [
                'Behavioral changes / nervousness / aggression (আচরণে পরিবর্তন ও আক্রমণাত্মক মনোভাব)',
                'Abnormal posture and staggering gait (অস্বাভাবিক অঙ্গভঙ্গি ও দুলে দুলে হাঁটা)',
                'Muscle tremors (পেশিতে কাঁপুনি)',
                'Hypersensitivity to touch and sound (স্পর্শ বা শব্দে অতিরিক্ত সংবেদনশীলতা)',
                'Weight loss despite normal appetite (খাবার ঠিকঠাক খেলেও ওজন কমে যাওয়া)',
            ],
            'ibr' => [
                'Severe respiratory distress and coughing (তীব্র শ্বাসকষ্ট ও কাশি)',
                'Nasal discharge / red nose (নাক দিয়ে পানি পড়া / নাক লাল হওয়া)',
                'Conjunctivitis and watery eyes (চোখ ওঠা বা চোখ দিয়ে পানি পড়া)',
                'High fever (উচ্চ জ্বর)',
                'Drop in milk production (দুধের উৎপাদন কমে যাওয়া)',
            ],
            'rinderpest' => [
                'High fever and depression (উচ্চ জ্বর ও তীব্র অবসাদ)',
                'Severe bloody diarrhea / dysentery (তীব্র রক্তযুক্ত পাতলা পায়খানা)',
                'Erosions in the mouth (মুখে ঘা বা ক্ষয়চিহ্ন)',
                'Dehydration and rapid death (পানিশূন্যতা এবং দ্রুত মৃত্যু)',
            ],

            'pi3' => [
                'Fever (জ্বর)',
                'Coughing (কাশি)',
                'Runny nose (নাক দিয়ে পানি পড়া)',
                'Watery eyes (চোখ দিয়ে পানি পড়া)',
                'Rapid breathing (দ্রুত শ্বাস-প্রশ্বাস)',
                'Respiratory distress (শ্বাসকষ্ট)',
                'Reduced appetite (ক্ষুধামন্দা)',
                'Weakness (দুর্বলতা)',
                'Pneumonia, especially in calves (বিশেষত বাছুরে নিউমোনিয়া)',
            ],

            'bovine_coronavirus' => [
                'Diarrhea (ডায়রিয়া)',
                'Severe dehydration (তীব্র পানিশূন্যতা)',
                'Loss of appetite (ক্ষুধামন্দা)',
                'Weakness and depression (দুর্বলতা ও অবসাদ)',
                'Fever (জ্বর)',
                'Nasal discharge (নাক দিয়ে পানি পড়া)',
                'Coughing (কাশি)',
                'Respiratory distress (শ্বাসকষ্ট)',
                'Reduced milk yield (দুধ উৎপাদন কমে যাওয়া)',
                'Sunken eyes (চোখ বসে যাওয়া)',
            ],
            'rotavirus' => [
                'Watery diarrhea (পানির মতো ডায়রিয়া)',
                'Dehydration (পানিশূন্যতা)',
                'Sunken eyes (চোখ বসে যাওয়া)',
                'Weakness (দুর্বলতা)',
                'Reduced milk intake (দুধ কম খাওয়া)',
                'Loss of appetite (ক্ষুধামন্দা)',
                'Weight loss (ওজন কমে যাওয়া)',
                'Dry mouth and nose (মুখ ও নাক শুকিয়ে যাওয়া)',
                'Difficulty standing (দাঁড়াতে কষ্ট হওয়া)',

                'Rotavirus Infection প্রধানত নবজাতক ও অল্পবয়সী বাছুরে (সাধারণত 1–3 সপ্তাহ বয়সে) তীব্র ডায়রিয়ার কারণ হয়।',
                'গুরুত্বপূর্ণ: Rotavirus-এ সাধারণত ডায়রিয়া ও পানিশূন্যতা সবচেয়ে প্রধান লক্ষণ। জ্বর অনেক ক্ষেত্রে থাকে না বা খুব হালকা থাকে, তাই এটিকে FMD, PI3 বা অন্যান্য শ্বাসতন্ত্রের ভাইরাসের মতো উচ্চ জ্বরের রোগ হিসেবে তালিকাভুক্ত করা ঠিক হবে না।',
            ],

            'bovine_herpesvirus' => [
                'High fever (উচ্চ জ্বর)',
                'Nasal discharge (নাক দিয়ে স্রাব পড়া)',
                'Coughing (কাশি)',
                'Difficulty breathing (শ্বাসকষ্ট)',
                'Red nose (নাক লাল হওয়া)',
                'Watery eyes (চোখ দিয়ে পানি পড়া)',
                'Conjunctivitis (কনজাংকটিভাইটিস)',
                'Loss of appetite (ক্ষুধামন্দা)',
                'Weakness (দুর্বলতা)',
                'Reduced milk yield (দুধ উৎপাদন কমে যাওয়া)',
                'Abortion (গর্ভপাত)',
                'Bovine Herpesvirus Infection সাধারণত Infectious Bovine Rhinotracheitis (IBR)-এর সাথে সম্পর্কিত। এটি শ্বাসতন্ত্র, চোখ এবং প্রজনন তন্ত্রকে আক্রান্ত করতে পারে। IBR-এর প্রধান লক্ষণগুলির মধ্যে রয়েছে উচ্চ জ্বর, নাক দিয়ে স্রাব পড়া, কাশি, শ্বাসকষ্ট, লাল নাক এবং চোখ দিয়ে পানি পড়া। তবে, Bovine Herpesvirus-এর অন্যান্য স্ট্রেইনগুলি বিভিন্ন লক্ষণ প্রদর্শন করতে পারে, যেমন প্রজনন সমস্যা (গর্ভপাত) বা চোখের সমস্যা (কনজাংকটিভাইটিস)। তাই এটি শুধুমাত্র IBR-এর সাথে সীমাবদ্ধ নয় এবং অন্যান্য ভাইরাস সংক্রমণের মতো শ্বাসতন্ত্রের লক্ষণও থাকতে পারে।',
            ],
            'mucosal_disease' => [
                'High fever (উচ্চ জ্বর)',
                'Severe depression and weakness (তীব্র অবসাদ ও দুর্বলতা)',
                'Profuse watery or bloody diarrhea (অতিরিক্ত পানির মতো বা রক্তযুক্ত ডায়রিয়া)',
                'Painful mouth ulcers and erosions (মুখে বেদনাদায়ক ঘা ও ক্ষয়)',
                'Excessive salivation / drooling (অতিরিক্ত লালা ঝরা)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Nasal discharge (নাক দিয়ে স্রাব পড়া)',
                'Eye discharge and conjunctivitis (চোখ দিয়ে পানি পড়া ও চোখের প্রদাহ)',
                'Rapid weight loss (দ্রুত ওজন হ্রাস)',
                'Dehydration (পানিশূন্যতা)',
                'Lameness due to lesions between claws (খুরের ফাঁকে ঘা হওয়ায় খুঁড়িয়ে হাঁটা)',
                'Sudden death in severe cases (গুরুতর ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],

            'bovine_papillomavirus' => [
                'Wart-like growths on skin (ত্বকে আঁচিলের মতো বৃদ্ধি)',
                'Small to large cauliflower-shaped masses (ফুলকপির মতো ছোট বা বড় গুটি)',
                'Growths on head, neck, shoulders, udder, or teats (মাথা, ঘাড়, কাঁধ, ওলান বা বোঁটায় গুটি)',
                'Rough and hard skin lesions (খসখসে ও শক্ত চামড়ার ক্ষত)',
                'Multiple warts appearing together (একাধিক আঁচিল একসাথে দেখা যায়)',
                'Difficulty in milking when teats are affected (বোঁটা আক্রান্ত হলে দুধ দোহনে সমস্যা)',
                'Bleeding from injured warts (আঘাত পেলে আঁচিল থেকে রক্তপাত)',
                'Secondary bacterial infection of damaged warts (ক্ষতিগ্রস্ত আঁচিলে দ্বিতীয় সংক্রমণ)',
                'Reduced feed intake in severe oral papillomas (মুখে আঁচিল হলে খাদ্য গ্রহণ কমে যায়)',
                'Generally normal body temperature and behavior (সাধারণত জ্বর থাকে না এবং আচরণ স্বাভাবিক থাকে)',
            ],

            'brsv' => [
                'High fever (উচ্চ জ্বর)',
                'Severe coughing (তীব্র কাশি)',
                'Rapid and difficult breathing (দ্রুত ও কষ্টকর শ্বাস-প্রশ্বাস)',
                'Nasal discharge (নাক দিয়ে স্রাব পড়া)',
                'Eye discharge / watery eyes (চোখ দিয়ে পানি পড়া)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Depression and lethargy (অবসাদ ও দুর্বলতা)',
                'Open-mouth breathing in severe cases (গুরুতর ক্ষেত্রে মুখ খুলে শ্বাস নেওয়া)',
                'Wheezing or abnormal lung sounds (শ্বাস নেওয়ার সময় শোঁ-শোঁ শব্দ)',
                'Foamy saliva around the mouth (মুখের চারপাশে ফেনাযুক্ত লালা)',
                'Neck extended while breathing (শ্বাস নিতে ঘাড় সোজা করে রাখা)',
                'Sudden death in severe pneumonia cases (তীব্র নিউমোনিয়ার ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],

            'bovine_parvovirus' => [
                'Usually no obvious symptoms in adult cattle (প্রাপ্তবয়স্ক গরুতে সাধারণত স্পষ্ট লক্ষণ দেখা যায় না)',
                'Repeat breeding (বারবার প্রজনন ব্যর্থতা)',
                'Early embryonic death (ভ্রূণের প্রাথমিক মৃত্যু)',
                'Infertility or reduced conception rate (বন্ধ্যাত্ব বা গর্ভধারণের হার কমে যাওয়া)',
                'Abortion in some cases (কিছু ক্ষেত্রে গর্ভপাত)',
                'Mummified fetus (মমিফাইড ভ্রূণ)',
                'Weak or stillborn calves (দুর্বল বা মৃত বাছুর জন্মানো)',
                'Irregular estrous cycle (অনিয়মিত হিট চক্র)',
                'Reduced reproductive performance (প্রজনন ক্ষমতা হ্রাস)',
                'Occasional mild fever (মাঝেমধ্যে হালকা জ্বর)',
                'Bovine Parvovirus Infection সাধারণত শ্বাসতন্ত্র বা পরিপাকতন্ত্রের তীব্র রোগ সৃষ্টি করে না।'
            ],

            'bluetongue' => [
                'High fever (উচ্চ জ্বর)',
                'Excessive salivation and drooling (অতিরিক্ত লালা ঝরা)',
                'Swollen and cyanotic (blue) tongue (জিহ্বা ফোলা ও নীলচে হওয়া)',
                'Ulcers and erosions in mouth (মুখে ঘা ও ক্ষয়)',
                'Nasal discharge (নাক দিয়ে স্রাব)',
                'Swelling of lips, face, and muzzle (ঠোঁট, মুখ ও নাক ফুলে যাওয়া)',
                'Difficulty in eating and drinking (খেতে ও পান করতে কষ্ট)',
                'Lameness due to coronitis (খুরের গোড়ায় প্রদাহ ও খুঁড়িয়ে হাঁটা)',
                'Respiratory distress (শ্বাসকষ্ট)',
                'Foul-smelling discharge from mouth or nose (দুর্গন্ধযুক্ত স্রাব)',
                'Weight loss and weakness (দুর্বলতা ও ওজন কমে যাওয়া)',
                'Abortion in pregnant animals (গর্ভবতী পশুতে গর্ভপাত)',
                'Bluetongue Disease (ব্লুটাং রোগ) হলো Culicoides নামের মশার মাধ্যমে ছড়ানো একটি ভাইরাল রোগ',
            ],

            'rabies' => [
                'Behavioral changes such as aggression or unusual tameness (আচরণে পরিবর্তন—হঠাৎ আক্রমণাত্মক বা অস্বাভাবিক শান্ত হওয়া)',
                'Excessive salivation / drooling (অতিরিক্ত লালা ঝরা)',
                'Difficulty swallowing (গিলতে কষ্ট হওয়া)',
                'Restlessness and nervousness (অস্থিরতা ও অস্বস্তি)',
                'Biting abnormal objects or self-mutilation (অস্বাভাবিক বস্তু কামড়ানো বা নিজেকে ক্ষত করা)',
                'Paralysis of throat or jaw muscles (গলা বা চোয়ালের পেশী পক্ষাঘাত)',
                'Hydrophobia-like signs (পানি খেতে ভয় বা কষ্ট) (পানিভীতি সদৃশ লক্ষণ)',
                'Staggering gait and incoordination (অসামঞ্জস্যপূর্ণ হাঁটা ও ভারসাম্যহীনতা)',
                'Seizures in some cases (কিছু ক্ষেত্রে খিঁচুনি)',
                'Hoarse vocalization or abnormal sound (গলার স্বর পরিবর্তন বা অস্বাভাবিক শব্দ)',
                'Progressive paralysis (ক্রমশ পক্ষাঘাত)',
                'Sudden death after neurological signs (স্নায়বিক লক্ষণের পর হঠাৎ মৃত্যু)',
                'Rabies (র‌্যাবিস / জলাতঙ্ক) হলো একটি মারাত্মক ভাইরাল রোগ যা স্নায়ুতন্ত্রকে আক্রমণ করে ।'
            ],
            'cowpox' => [
                'Fever (হালকা থেকে মাঝারি জ্বর)',
                'Lethargy and weakness (অবসাদ ও দুর্বলতা)',
                'Reduced feed intake (খাদ্যে অনীহা)',
                'Papules on udder, teats, or skin (ওলান, বোঁটা বা ত্বকে ছোট গুটি)',
                'Progression from papules to vesicles and pustules (গুটি থেকে ফোসকা ও পরে পুঁজভর্তি ক্ষত)',
                'Ulceration and crust formation (ঘা হয়ে খোসা পড়া)',
                'Pain and swelling at lesion sites (ক্ষতস্থানে ব্যথা ও ফোলা)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Lesions mainly on milking areas (দোহনকৃত স্থানে বেশি ক্ষত দেখা যায়)',
                'Swollen lymph nodes in severe cases (গুরুতর ক্ষেত্রে লসিকাগ্রন্থি ফোলা)',
                'Slow healing of skin lesions (ক্ষত শুকাতে দেরি হয়)',
                'Cowpox (কাউপক্স) সাধারণত একটি মৃদু ভাইরাল রোগ যা বেশি দেখা যায় দুধালো গাভীর ওলান ও বোঁটায়।',
            ],

            'mcf' => [
                'High fever (উচ্চ জ্বর)',
                'Severe depression and weakness (তীব্র অবসাদ ও দুর্বলতা)',
                'Profuse nasal discharge (অতিরিক্ত নাক দিয়ে স্রাব)',
                'Eye inflammation with cloudy cornea (চোখে প্রদাহ ও কর্নিয়া ঘোলা হওয়া)',
                'Severe conjunctivitis (তীব্র চোখের প্রদাহ)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Erosions and ulcers in mouth (মুখে ঘা ও ক্ষয়)',
                'Swollen lymph nodes (লসিকাগ্রন্থি ফুলে যাওয়া)',
                'Diarrhea (ডায়রিয়া)',
                'Respiratory distress (শ্বাসকষ্ট)',
                'Skin lesions and crusting in some cases (কিছু ক্ষেত্রে ত্বকে ক্ষত ও খোসা)',
                'Neurological signs such as incoordination or blindness (স্নায়বিক সমস্যা যেমন ভারসাম্যহীনতা বা অন্ধত্ব)',
                'Rapid deterioration and high mortality (দ্রুত অবনতি ও উচ্চ মৃত্যুহার)',
                'Malignant Catarrhal Fever (MCF) হলো একটি মারাত্মক ভাইরাল রোগ যা সাধারণত ভেড়া বা wildebeest থেকে গরুতে ছড়ায়।'
            ],
            'ehd' => [
                'High fever (উচ্চ জ্বর)',
                'Sudden loss of appetite (হঠাৎ খাদ্যে অনীহা)',
                'Depression and weakness (অবসাদ ও দুর্বলতা)',
                'Swelling of face, neck, or eyelids (মুখ, ঘাড় বা চোখের পাতা ফোলা)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Nasal discharge (নাক দিয়ে স্রাব)',
                'Difficulty breathing (শ্বাসকষ্ট)',
                'Lameness due to hoof lesions (খুরের ক্ষতের কারণে খুঁড়িয়ে হাঁটা)',
                'Ulcers in mouth and nose (মুখ ও নাকে ঘা)',
                'Internal hemorrhages (internal bleeding) (শরীরের ভিতরে রক্তক্ষরণ)',
                'Dark or bloody feces (কালো বা রক্তযুক্ত পায়খানা)',
                'Stiffness and reluctance to move (শরীর শক্ত হয়ে যাওয়া ও চলাফেরায় অনীহা)',
                'Rapid weight loss (দ্রুত ওজন কমে যাওয়া)',
                'Sudden death in severe cases (গুরুতর ক্ষেত্রে হঠাৎ মৃত্যু)',
                'Epizootic Hemorrhagic Disease (EHD) হলো একটি Culicoides midge–borne viral disease যা cattle ও deer-এ বেশি দেখা যায়।'
            ],


            'bovine_adenovirus' => [
                'Fever (উচ্চ জ্বর)',
                'Nasal discharge (নাক দিয়ে স্রাব পড়া)',
                'Dry or moist cough (শুকনো বা কফযুক্ত কাশি)',
                'Difficulty breathing / respiratory distress (শ্বাসকষ্ট)',
                'Pneumonia in young calves (বাছুরে নিউমোনিয়া)',
                'Eye discharge and conjunctivitis (চোখ দিয়ে পানি পড়া ও চোখের প্রদাহ)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Depression and weakness (অবসাদ ও দুর্বলতা)',
                'Watery diarrhea in calves (বাছুরে পাতলা পায়খানা)',
                'Dehydration (পানিশূন্যতা)',
                'Swollen lymph nodes in respiratory cases (শ্বাসতন্ত্র আক্রান্ত হলে লসিকাগ্রন্থি ফোলা)',
                'Reduced weight gain in growing calves (বর্ধনশীল বাছুরে ওজন বৃদ্ধি কমে যাওয়া)',
                'Secondary bacterial infection leading to pneumonia (দ্বিতীয় ব্যাকটেরিয়াল সংক্রমণে নিউমোনিয়া)',
                'Bovine Adenovirus Infection সাধারণত শ্বাসতন্ত্র ও পরিপাকতন্ত্রকে আক্রান্ত করে, বিশেষ করে বাছুরে বেশি দেখা যায়।'
            ],
            'bovine_enteric_virus' => [
                'Watery diarrhea (পাতলা পানির মতো পায়খানা)',
                'Dehydration (পানিশূন্যতা)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Weakness and lethargy (দুর্বলতা ও অবসাদ)',
                'Weight loss (দ্রুত ওজন কমে যাওয়া)',
                'Foul-smelling feces (দুর্গন্ধযুক্ত পায়খানা)',
                'Fever in early stage (প্রাথমিক পর্যায়ে জ্বর)',
                'Abdominal pain / discomfort (পেট ব্যথা বা অস্বস্তি)',
                'Sunken eyes due to dehydration (পানিশূন্যতার কারণে চোখ বসে যাওয়া)',
                'Reduced milk production in adult cows (দুধ উৎপাদন কমে যাওয়া)',
                'Poor growth in calves (বাছুরে বৃদ্ধি কমে যাওয়া)',
                'Occasional mucus in feces (মলে শ্লেষ্মা থাকতে পারে)',
                'Secondary bacterial infection (দ্বিতীয় ব্যাকটেরিয়াল সংক্রমণ)',
                'Bovine Enteric Viral Infection মূলত অন্ত্র (intestine) আক্রান্ত করে এমন ভাইরাল সংক্রমণ।'
            ],


            'calf_coronavirus_complex' => [
                'Watery diarrhea in calves (বাছুরে পানির মতো পাতলা ডায়রিয়া)',
                'Foul-smelling feces (দুর্গন্ধযুক্ত পায়খানা)',
                'Yellowish or greenish diarrhea (হলুদ বা সবুজ রঙের পাতলা পায়খানা)',
                'Severe dehydration (তীব্র পানিশূন্যতা)',
                'Sunken eyes (চোখ বসে যাওয়া)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Weakness and depression (দুর্বলতা ও অবসাদ)',
                'Rapid weight loss (দ্রুত ওজন কমে যাওয়া)',
                'Mild fever or no fever (হালকা জ্বর বা জ্বর নাও থাকতে পারে)',
                'Abdominal discomfort and bloating (পেটে অস্বস্তি ও ফাঁপা ভাব)',
                'Reduced suckling reflex in calves (বাছুরে দুধ চোষার আগ্রহ কমে যাওয়া)',
                'Death in severe dehydration cases (তীব্র পানিশূন্যতায় মৃত্যু)',
                'Mixed infection signs with other enteric pathogens (অন্যান্য জীবাণুর সাথে মিশ্র সংক্রমণের লক্ষণ)',
                'Coronavirus Calf Diarrhea Complex হলো বাছুরের একটি গুরুত্বপূর্ণ অন্ত্রজনিত ভাইরাল রোগ, যেখানে করোনাভাইরাস সাধারণত অন্যান্য জীবাণুর সাথে মিশ্র সংক্রমণ তৈরি করে।'
            ],


            'calf_viral_pneumonia' => [
                'Fever (উচ্চ জ্বর)',
                'Dry or moist cough (শুকনো বা কফযুক্ত কাশি)',
                'Rapid breathing (দ্রুত শ্বাস-প্রশ্বাস)',
                'Difficulty breathing / dyspnea (শ্বাসকষ্ট)',
                'Nasal discharge (নাক দিয়ে স্রাব পড়া)',
                'Eye discharge (চোখ দিয়ে পানি পড়া)',
                'Depression and weakness (অবসাদ ও দুর্বলতা)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Lung inflammation / pneumonia signs (ফুসফুসে প্রদাহ ও নিউমোনিয়ার লক্ষণ)',
                'Crackling lung sounds (ফুসফুসে অস্বাভাবিক শব্দ)',
                'Mouth breathing in severe cases (গুরুতর ক্ষেত্রে মুখ দিয়ে শ্বাস নেওয়া)',
                'Reduced weight gain in calves (বাছুরে বৃদ্ধি কমে যাওয়া)',
                'Secondary bacterial infection leading to severe pneumonia (দ্বিতীয় ব্যাকটেরিয়াল সংক্রমণে মারাত্মক নিউমোনিয়া)',
                'Sudden death in severe respiratory distress (তীব্র শ্বাসকষ্টে হঠাৎ মৃত্যু)',
                'Calf Viral Pneumonia Syndrome সাধারণত একাধিক ভাইরাস (যেমন PI3, BRSV, Adenovirus, Coronavirus) মিলে বাছুরের শ্বাসতন্ত্রে সংক্রমণ সৃষ্টি করে।'
            ],

            'vesicular_stomatitis' => [
                'Fever (উচ্চ জ্বর)',
                'Excessive salivation / drooling (অতিরিক্ত লালা ঝরা)',
                'Vesicles (blisters) in mouth, tongue, lips, and gums (মুখ, জিহ্বা, ঠোঁট ও মাড়িতে ফোসকা)',
                'Ruptured vesicles forming painful ulcers (ফোসকা ফেটে বেদনাদায়ক ঘা হওয়া)',
                'Difficulty eating and drinking (খেতে ও পান করতে কষ্ট)',
                'Reduced feed intake (খাদ্যে অনীহা)',
                'Swelling of lips and mouth area (ঠোঁট ও মুখ ফোলা)',
                'Lameness due to lesions on hooves or interdigital skin (খুরে ক্ষত হওয়ায় খুঁড়িয়ে হাঁটা)',
                'Nasal discharge (নাক দিয়ে স্রাব)',
                'Depression and weakness (অবসাদ ও দুর্বলতা)',
                'Weight loss (ওজন কমে যাওয়া)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Secondary bacterial infection of ulcers (ঘায়ে দ্বিতীয় ব্যাকটেরিয়াল সংক্রমণ)',
                'Vesicular Stomatitis (ভেসিকুলার স্টোমাটাইটিস) হলো একটি ভাইরাল রোগ যা FMD-এর মতো লক্ষণ দেখায়।'
            ],
            'ovine_immunodeficiency_like' => [
                'Progressive weight loss (ধীরে ধীরে শরীর শুকিয়ে যাওয়া)',
                'Chronic weakness and lethargy (দীর্ঘস্থায়ী দুর্বলতা ও অবসাদ)',
                'Recurrent respiratory infections (বারবার শ্বাসতন্ত্রের সংক্রমণ)',
                'Persistent diarrhea (দীর্ঘস্থায়ী ডায়রিয়া)',
                'Enlarged lymph nodes (লসিকাগ্রন্থি ফুলে যাওয়া)',
                'Poor wool or coat condition (উলের/চুলের অবস্থা খারাপ হওয়া)',
                'Reduced immune response (রোগ প্রতিরোধ ক্ষমতা কমে যাওয়া)',
                'Slow healing of wounds (ক্ষত শুকাতে দেরি হওয়া)',
                'Secondary bacterial infections (সহজে দ্বিতীয় ব্যাকটেরিয়াল সংক্রমণ হওয়া)',
                'Fever in advanced stages (শেষ পর্যায়ে জ্বর দেখা দিতে পারে)',
                'Reduced fertility (প্রজনন ক্ষমতা হ্রাস)',
                'Emaciation in chronic cases (দীর্ঘমেয়াদে মারাত্মক শুকিয়ে যাওয়া)',
                'Ovine Immunodeficiency-like Virus Infection সাধারণত ভেড়ার রোগ প্রতিরোধ ক্ষমতা দুর্বল করে দেয়, অনেকটা “slow progressive wasting disease” এর মতো।'

            ],

            'jembrana_like' => [
                'Sudden high fever (হঠাৎ উচ্চ জ্বর)',
                'Severe depression and weakness (তীব্র অবসাদ ও দুর্বলতা)',
                'Swollen lymph nodes (লসিকাগ্রন্থি ফুলে যাওয়া)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Rapid weight loss (দ্রুত ওজন কমে যাওয়া)',
                'Profuse diarrhea (তীব্র ডায়রিয়া)',
                'Pale mucous membranes due to anemia (রক্তশূন্যতার কারণে চোখ/মুখ ফ্যাকাশে হওয়া)',
                'Dehydration (পানিশূন্যতা)',
                'Enlarged spleen (প্লীহা বড় হয়ে যাওয়া)',
                'Muscle weakness and reluctance to move (পেশী দুর্বলতা ও নড়াচড়ায় অনীহা)',
                'Secondary infections due to immunosuppression (রোগ প্রতিরোধ ক্ষমতা কমে দ্বিতীয় সংক্রমণ)',
                'Sudden death in severe cases (গুরুতর ক্ষেত্রে হঠাৎ মৃত্যু)',
                'Jembrana Disease-like Syndrome সাধারণত একটি acute viral systemic disease pattern, যেখানে পুরো শরীর আক্রান্ত হয়।'
            ],






            // =========================================================================
            // Bacterial Diseases (ব্যাকটেরিয়াজনিত রোগ)
            // =========================================================================
            'anthrax' => [
                'Sudden death within hours (কয়েক ঘণ্টার মধ্যে হঠাৎ মৃত্যু)',
                'Bleeding of dark, unclotted blood from body openings (শরীরের বিভিন্ন প্রাকৃতিক ছিদ্র থেকে জমাট না বাঁধা কালচে রক্তপাত)',
                'High fever and severe respiratory distress before death (মৃত্যুর ঠিক আগে তীব্র জ্বর ও শ্বাসকষ্ট)',
                'Rapid bloating of the carcass (মৃতদেহ দ্রুত ফুলে যাওয়া / ফেঁপে যাওয়া)',
            ],
            'bq' => [
                'Sudden high fever (হঠাৎ উচ্চ জ্বর)',
                'Hot, painful swelling in heavy muscles like thigh (উরুর শক্ত মাংসপেশিতে গরম ও বেদনাদায়ক ফোলা)',
                'Crepitating / crackling sound when swelling is pressed (ফোলা স্থানে চাপ দিলে গ্যাসের কারণে মড়মড় শব্দ হওয়া)',
                'Severe lameness / reluctance to move (তীব্র খোঁড়ানো / হাঁটতে না পারা)',
                'Skin over the swelling becomes dry, dark, and leathery (আক্রান্ত অংশের চামড়া শুকিয়ে কালচে ও শক্ত হয়ে যাওয়া)',
            ],

            'hs' => [
                'Sudden high fever (হঠাৎ উচ্চ জ্বর)',
                'Severe depression and weakness (তীব্র অবসাদ ও দুর্বলতা)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Rapid breathing / respiratory distress (দ্রুত শ্বাস-প্রশ্বাস ও শ্বাসকষ্ট)',
                'Swelling of throat, neck, and brisket region (গলা, ঘাড় ও বুকের নিচে ফোলা)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Nasal discharge (নাক দিয়ে স্রাব)',
                'Coughing in some cases (কিছু ক্ষেত্রে কাশি)',
                'Painful swallowing and reluctance to move (গিলতে কষ্ট ও নড়াচড়ায় অনীহা)',
                'Collapse and inability to stand (হঠাৎ পড়ে যাওয়া ও দাঁড়াতে না পারা)',
                'Cyanosis of tongue and mucous membranes (জিহ্বা ও মিউকাস ঝিল্লি নীলচে হওয়া)',
                'Septicemia signs (রক্তে সংক্রমণের লক্ষণ)',
                'Sudden death within 24–48 hours in acute cases (তীব্র ক্ষেত্রে ২৪–৪৮ ঘণ্টার মধ্যে মৃত্যু)',
                'Hemorrhagic Septicemia (HS) হলো Pasteurella multocida দ্বারা সৃষ্ট একটি মারাত্মক ব্যাকটেরিয়াল রোগ।'
            ],


            'blackleg' => [
                'Severe muscle inflammation (মাংসপেশির তীব্র প্রদাহ)',
                'Sudden high fever and depression (হঠাৎ তীব্র জ্বর ও নিস্তেজ ভাব)',
                'Lameness in hind or forelimbs (সামনের বা পেছনের পায়ে তীব্র খোঁড়ানো)',
                'Rapid deterioration leading to sudden death (দ্রুত অবস্থার অবনতি এবং আকস্মিক মৃত্যু)',
            ],
            'brucellosis' => [
                'Abortion in the third trimester / late pregnancy (গর্ভের শেষ ৩ মাসের মধ্যে গর্ভপাত)',
                'Retained placenta / afterbirth (গর্ভফুল বা ফুল না পড়া)',
                'Infertility or delayed breeding (বন্ধ্যাত্ব বা পুনরায় গর্ভধারণে সমস্যা)',
                'Swollen joints / hygroma (পায়ের জয়েন্ট বা গিঁট ফুলে যাওয়া)',
                'Orchitis in bulls / swollen testicles (ষাঁড়ের অণ্ডকোষ ফুলে যাওয়া)',
            ],
            'tuberculosis' => [
                'Chronic, hacking cough (দীর্ঘস্থায়ী ও শুকনো কাশি)',
                'Progressive emaciation / weight loss (ক্রমাগত শরীর শুকিয়ে যাওয়া ও ওজন হ্রাস)',
                'Fluctuating low-grade fever (উত্থান-পতনশীল মৃদু জ্বর)',
                'Difficulty breathing or labored respiration (শ্বাসকষ্ট বা কষ্টকর শ্বাস-প্রশ্বাস)',
                'Enlarged superficial lymph nodes (শরীরের বাইরের লিম্ফ নোড বা গ্ল্যান্ড ফুলে যাওয়া)',
            ],
            'mastitis' => [
                'Swollen, hot, and painful udder/teats (ওলান বা স্তন ফুলে লাল, গরম ও বেদনাদায়ক হওয়া)',
                'Abnormal milk - watery, clots, flakes, or blood-tinged (দুধে দানা, ছানা, পুঁজ বা রক্তের ভাব থাকা)',
                'Hardness of the udder tissue (ওলান শক্ত হয়ে যাওয়া)',
                'Reduction or complete cessation of milk flow (দুধ কমে যাওয়া বা একেবারে বন্ধ হয়ে যাওয়া)',
            ],
            'johnes' => [
                'Chronic, intermittent or persistent watery diarrhea (দীর্ঘস্থায়ী ও লাগাতার পাতলা পায়খানা)',
                'Severe progressive weight loss / wasting (খাবার খাওয়ার পরও পশুর হাড্ডিসার হয়ে যাওয়া)',
                'Bottle jaw / edema under the jaw (থুতনির নিচে বা গলার নিচে তরল জমে ফুলে যাওয়া)',
                'Rough and dull hair coat (লোম খসখসে ও উজ্জ্বলতাহীন হওয়া)',
            ],

            'colibacillosis' => [
                'Severe watery diarrhea, often yellowish or white (তীব্র পাতলা পায়খানা, হলদে বা সাদা রঙের)',
                'Dehydration and weakness (পানিশূন্যতা ও দুর্বলতা)',
                'Loss of appetite and depression (খাবারে অনীহা ও অবসাদ)',
                'Fever or sometimes subnormal temperature (জ্বর বা শরীরের তাপমাত্রা কমে যাওয়া)',
                'Rapid weight loss, especially in calves (বাছুরে দ্রুত ওজন কমে যাওয়া)',
            ],

            'leptospirosis' => [
                'High fever and lethargy (উচ্চ জ্বর এবং নিস্তেজ ভাব)',
                'Hemoglobinuria / dark red or port-wine colored urine (গাঢ় লাল বা কফি রঙের প্রস্রাব)',
                'Jaundice / yellowing of eyes and gums (জন্ডিস বা চোখ ও মাড়ি হলুদ হয়ে যাওয়া)',
                'Abortion and birth of weak calves (গর্ভপাত অথবা অত্যন্ত দুর্বল বাচ্চার জন্ম)',
                'Sharp drop in milk production with thick, blood-clotted milk (দুধে অস্বাভাবিক রক্ত বা হলদে ভাব দেখা যাওয়া)',
            ],

            'listeriosis' => [
                'Fever (জ্বর)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Depression and weakness (অবসাদ ও দুর্বলতা)',
                'Circling movement (একদিকে ঘুরে ঘুরে হাঁটা)',
                'Head tilt (মাথা একদিকে কাত হয়ে থাকা)',
                'Facial paralysis (মুখের পক্ষাঘাত)',
                'Drooling of saliva (অতিরিক্ত লালা ঝরা)',
                'Difficulty swallowing (গিলতে কষ্ট হওয়া)',
                'Incoordination / staggering gait (ভারসাম্যহীনভাবে হাঁটা)',
                'Blindness in one or both eyes (এক বা দুই চোখে অন্ধত্ব)',
                'Ear droop on affected side (আক্রান্ত পাশে কান ঝুলে পড়া)',
                'Muscle tremors (পেশীতে কাঁপুনি)',
                'Seizures in severe cases (গুরুতর ক্ষেত্রে খিঁচুনি)',
                'Sudden death in advanced cases (শেষ পর্যায়ে হঠাৎ মৃত্যু)',
                'Listeriosis (লিস্টেরিওসিস) হলো Listeria monocytogenes দ্বারা সৃষ্ট একটি ব্যাকটেরিয়াল রোগ, যা সাধারণত স্নায়ুতন্ত্রকে আক্রান্ত করে।'
            ],

            'salmonellosis' => [
                'High fever and weakness (উচ্চ জ্বর ও দুর্বলতা)',
                'Severe diarrhea, often watery or bloody (তীব্র পাতলা বা রক্তযুক্ত পায়খানা)',
                'Loss of appetite (খাবারে অনীহা)',
                'Dehydration and rapid weight loss (পানিশূন্যতা ও দ্রুত ওজন কমে যাওয়া)',
                'Abortion in pregnant animals (গর্ভবতী পশুতে গর্ভপাত হতে পারে)',
            ],

            'pasteurellosis' => [
                'High fever and sudden illness (উচ্চ জ্বর ও হঠাৎ অসুস্থতা)',
                'Severe respiratory distress (শ্বাসকষ্ট ও দ্রুত শ্বাস-প্রশ্বাস)',
                'Nasal discharge, initially serous then purulent (নাক দিয়ে পানি পড়া, পরে পুঁজযুক্ত স্রাব)',
                'Coughing and pneumonia signs (কাশি ও নিউমোনিয়ার লক্ষণ)',
                'Loss of appetite and weakness (খাবারে অনীহা ও দুর্বলতা)',
                'Sudden death in acute cases (তীব্র ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],



            'calf_scour' => [
                'Severe watery diarrhea (তীব্র পাতলা পায়খানা)',
                'Dehydration with sunken eyes (পানিশূন্যতা ও চোখ বসে যাওয়া)',
                'Weakness and inability to stand properly (দুর্বলতা ও দাঁড়াতে সমস্যা)',
                'Loss of appetite (খাবারে অনীহা)',
                'Rapid weight loss and stunted growth (দ্রুত ওজন কমে যাওয়া ও বৃদ্ধি ব্যাহত হওয়া)',
            ],

            'enterotoxemia' => [
                'Sudden onset of illness with high fever (হঠাৎ শুরু হওয়া তীব্র জ্বর)',
                'Severe abdominal pain and bloating (তীব্র পেটব্যথা ও পেট ফাঁপা)',
                'Watery or bloody diarrhea (পাতলা বা রক্তযুক্ত পায়খানা)',
                'Neurological signs such as incoordination or convulsions (স্নায়বিক সমস্যা যেমন খিঁচুনি বা ভারসাম্য হারানো)',
                'Sudden death in acute cases (তীব্র ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],


            'bacterial_enteritis' => [
                'Watery diarrhea (পাতলা পায়খানা)',
                'Sometimes mucus or blood in feces (মলে শ্লেষ্মা বা রক্ত থাকতে পারে)',
                'Abdominal pain and discomfort (পেট ব্যথা ও অস্বস্তি)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Dehydration and weakness (পানিশূন্যতা ও দুর্বলতা)',
                'Fever in some cases (কিছু ক্ষেত্রে জ্বর)',
                'Reduced growth in young animals (ছোট প্রাণীতে বৃদ্ধি কমে যাওয়া)',
            ],


            'pneumonia' => [
                'Fever and depression (জ্বর ও অবসাদ)',
                'Dry or moist cough (শুকনো বা কফযুক্ত কাশি)',
                'Rapid and labored breathing (দ্রুত ও কষ্টকর শ্বাস-প্রশ্বাস)',
                'Nasal discharge (নাক দিয়ে স্রাব)',
                'Loss of appetite (খাবারে অনীহা)',
                'Crackling or abnormal lung sounds (ফুসফুসে অস্বাভাবিক শব্দ)',
                'Weakness and reduced activity (দুর্বলতা ও চলাফেরা কমে যাওয়া)',
                'Mouth breathing in severe cases (গুরুতর ক্ষেত্রে মুখ দিয়ে শ্বাস নেওয়া)',
                'Reduced weight gain in young animals (বাছুরে বৃদ্ধি কমে যাওয়া)',
                'Death in severe untreated cases (চিকিৎসা না হলে মৃত্যু হতে পারে)',
            ],


            'necrotic_laryngitis' => [
                'Severe fever and depression (তীব্র জ্বর ও অবসাদ)',
                'Difficulty breathing (শ্বাসকষ্ট)',
                'Painful swallowing (গিলতে তীব্র ব্যথা)',
                'Foul-smelling breath (মুখে দুর্গন্ধ)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Coughing and choking sounds (কাশি ও শ্বাস আটকে যাওয়ার মতো শব্দ)',
                'Swelling in throat and neck region (গলা ও ঘাড়ে ফোলা)',
                'Reduced feed intake or refusal to eat (খাবার খেতে অনীহা বা না খাওয়া)',
                'Necrotic lesions in larynx and throat (গলা ও ল্যারিংসে পচন ধরার মতো ক্ষত)',
                'Severe respiratory distress (তীব্র শ্বাসকষ্ট)',
            ],

            'bacterial_rhinitis' => [
                'Nasal discharge, initially watery then mucopurulent (নাক দিয়ে প্রথমে পানি, পরে পুঁজযুক্ত স্রাব)',
                'Frequent sneezing (বারবার হাঁচি)',
                'Nasal congestion and difficulty breathing (নাক বন্ধ হয়ে শ্বাসকষ্ট)',
                'Swelling and redness of nasal mucosa (নাসারন্ধ্রের ভেতর ফোলা ও লালচে হওয়া)',
                'Reduced feed intake (খাবারে অনীহা)',
                'Mild fever (হালকা জ্বর)',
                'Depression and weakness (অবসাদ ও দুর্বলতা)',
            ],


            'metritis' => [
                'Fever and depression (জ্বর ও অবসাদ)',
                'Foul-smelling uterine discharge (দুর্গন্ধযুক্ত জরায়ু স্রাব)',
                'Reduced or no appetite (খাবারে অনীহা বা না খাওয়া)',
                'Decreased milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Swollen and painful uterus (জরায়ু ফুলে যাওয়া ও ব্যথা)',
                'Offensive smell from genital tract (প্রজনন অঙ্গ থেকে দুর্গন্ধ)',
                'Weakness and reduced activity (দুর্বলতা ও কম চলাফেরা)',
            ],

            'piometra' => [
                'Fever (জ্বর)',
                'Purulent vaginal discharge (পুঁজযুক্ত যোনি স্রাব)',
                'Foul-smelling discharge (দুর্গন্ধযুক্ত স্রাব)',
                'Loss of appetite (ক্ষুধামন্দা)',
                'Depression / lethargy (নিস্তেজতা ও দুর্বলতা)',
                'Frequent urination (ঘন ঘন প্রস্রাব)',
                'Increased thirst (অতিরিক্ত পানি পান)',
                'Abdominal enlargement (পেট ফুলে যাওয়া)',
                'Weight loss (ওজন কমে যাওয়া)',
                'Reduced fertility (প্রজনন ক্ষমতা হ্রাস)',
                'Failure to conceive (গর্ভধারণে ব্যর্থতা)',
                'Weakness (দুর্বলতা)',
                'Dehydration (পানিশূন্যতা)',
                'Septicemia in severe cases (গুরুতর ক্ষেত্রে রক্তে সংক্রমণ)',
            ],


            'campylobacteriosis' => [
                'Infertility or reduced conception rate (বন্ধ্যাত্ব বা গর্ভধারণে ব্যর্থতা)',
                'Early embryonic death (ভ্রূণের প্রাথমিক মৃত্যু)',
                'Irregular or prolonged estrus cycle (হিট চক্র অনিয়মিত বা দীর্ঘায়িত হওয়া)',
                'Mucopurulent vaginal discharge (যোনি থেকে শ্লেষ্মা ও পুঁজযুক্ত স্রাব)',
                'Repeat breeding (বারবার প্রজননে ব্যর্থতা)',
                'Occasional abortion in mid to late pregnancy (গর্ভাবস্থার মাঝামাঝি বা শেষ দিকে গর্ভপাত)',
            ],

            'chlamydial_abortion' => [
                'Late-term abortion, usually without prior signs (গর্ভাবস্থার শেষ দিকে হঠাৎ গর্ভপাত)',
                'Fever and mild depression before abortion (গর্ভপাতের আগে হালকা জ্বর ও অবসাদ)',
                'Mucopurulent vaginal discharge (যোনি থেকে শ্লেষ্মা ও পুঁজযুক্ত স্রাব)',
                'Retained placenta after abortion (গর্ভপাতের পর প্লাসেন্টা না পড়া)',
                'Weak newborn calves if born alive (জন্মালে দুর্বল বাছুর)',
            ],



            'septic_mastitis' => [
                'High fever and severe depression (উচ্চ জ্বর ও তীব্র অবসাদ)',
                'Swollen, hot and extremely painful udder (উদর খুব ফুলে যাওয়া, গরম ও তীব্র ব্যথাযুক্ত)',
                'Watery milk mixed with pus, blood or flakes (দুধে পুঁজ, রক্ত বা দানা দেখা যায়)',
                'Marked drop or complete loss of milk production (দুধ উৎপাদন হঠাৎ অনেক কমে যাওয়া বা বন্ধ হওয়া)',
                'Loss of appetite (খাবারে অনীহা)',
                'Rapid dehydration and weakness (দ্রুত পানিশূন্যতা ও দুর্বলতা)',
                'Offensive smell from milk or udder (দুধ বা উদর থেকে দুর্গন্ধ)',
                'In severe cases, systemic infection and toxemia (গুরুতর ক্ষেত্রে সারা শরীরে সংক্রমণ ও টক্সেমিয়া)',
            ],

            'gangrenous_mastitis' => [
                'Severe swelling and hardening of udder (উদর অত্যন্ত ফুলে শক্ত হয়ে যাওয়া)',
                'Cold, bluish or dark discoloration of udder skin (উদরের চামড়া নীলচে বা কালচে হয়ে যাওয়া)',
                'Severe pain followed by loss of sensation in affected quarter (তীব্র ব্যথা পরে আক্রান্ত অংশে অনুভূতি কমে যাওয়া)',
                'Watery, foul-smelling milk with blood and tissue debris (দুর্গন্ধযুক্ত পানি মতো দুধে রক্ত ও টিস্যু দেখা যায়)',
                'High fever followed by drop in body temperature in severe cases (উচ্চ জ্বরের পর গুরুতর ক্ষেত্রে শরীরের তাপমাত্রা কমে যাওয়া)',
                'Rapid loss of milk production (দুধ উৎপাদন দ্রুত বন্ধ হয়ে যাওয়া)',
                'Toxic signs like weakness, dehydration, and depression (দুর্বলতা, পানিশূন্যতা ও অবসাদ দেখা যায়)',
                'In severe cases, necrosis and sloughing of udder tissue (গুরুতর ক্ষেত্রে স্তনের টিস্যু পচে ঝরে পড়া)',
            ],


            'dematophilosis' => [
                'Thick, crusty scabs on skin (চামড়ায় মোটা খোসা/স্ক্যাব তৈরি হওয়া)',
                'Hair loss in affected areas (আক্রান্ত স্থানে লোম ঝরে যাওয়া)',
                'Moist, sticky lesions with pus (ভেজা ও পুঁজযুক্ত ক্ষত)',
                'Pain and irritation on touch (ছুঁলেই ব্যথা ও অস্বস্তি)',
                'Lesions often start on back, neck, and shoulders (পিঠ, ঘাড় ও কাঁধে বেশি দেখা যায়)',
                'Foul odor from infected skin (সংক্রমিত স্থানে দুর্গন্ধ)',
                'Skin becomes thickened and wrinkled over time (চামড়া মোটা ও কুঁচকে যাওয়া)',
                'Reduced body condition due to chronic infection (দীর্ঘমেয়াদে শরীর দুর্বল হয়ে যাওয়া)',
            ],

            'abscess' => [
                'Localized swelling with pain (নির্দিষ্ট স্থানে ফোলা ও ব্যথা)',
                'Warm and tender area on touch (ছুঁলে গরম ও সংবেদনশীল লাগে)',
                'Accumulation of pus inside the swelling (ফোলার ভিতরে পুঁজ জমা)',
                'Soft center with hard surrounding tissue (মাঝে নরম, চারপাশে শক্ত অংশ)',
                'Fever in case of severe or deep infection (গভীর সংক্রমণে জ্বর হতে পারে)',
                'Loss of appetite and mild weakness (খাবারে অনীহা ও হালকা দুর্বলতা)',
                'Rupture of abscess releasing foul-smelling pus (ফেটে দুর্গন্ধযুক্ত পুঁজ বের হওয়া)',
            ],

            'cellulitis' => [
                'Diffuse swelling of skin and subcutaneous tissue (ত্বক ও নিচের টিস্যুতে বিস্তৃত ফোলা)',
                'Painful and hot area on touch (ছুঁলে ব্যথা ও গরম লাগে)',
                'Redness of affected skin (আক্রান্ত স্থানে লালচে ভাব)',
                'Fever and depression (জ্বর ও অবসাদ)',
                'Loss of appetite (খাদ্যে অনীহা)',
                'Firm swelling that spreads gradually (ধীরে ধীরে ছড়িয়ে পড়া শক্ত ফোলা)',
                'Lameness if located on limbs (পায়ে হলে খুঁড়িয়ে হাঁটা)',
            ],

            'foot_rot' => [
                'Lameness and reluctance to walk (খুঁড়িয়ে হাঁটা ও হাঁটতে অনীহা)',
                'Severe pain in the affected hoof (আক্রান্ত খুরে তীব্র ব্যথা)',
                'Swelling between the claws (খুরের দুই আঙুলের মাঝে ফোলা)',
                'Foul-smelling discharge from hoof (খুর থেকে দুর্গন্ধযুক্ত স্রাব)',
                'Separation and necrosis of hoof tissue (খুরের টিস্যু পচে যাওয়া ও আলাদা হয়ে যাওয়া)',
                'Reddening and inflammation of interdigital skin (খুরের মাঝের ত্বক লাল ও প্রদাহযুক্ত হওয়া)',
                'Reduced feed intake due to pain (ব্যথার কারণে খাবারে অনীহা)',
                'Weight loss in chronic cases (দীর্ঘমেয়াদে ওজন কমে যাওয়া)',
            ],

            'necrobacillosis' => [
                'Severe lameness (তীব্র খুঁড়িয়ে হাঁটা)',
                'Swelling and pain in the affected area (আক্রান্ত স্থানে ফোলা ও ব্যথা)',
                'Necrotic (dead tissue) lesions with foul odor (পচা টিস্যুযুক্ত দুর্গন্ধযুক্ত ক্ষত)',
                'Loss of appetite and depression (খাবারে অনীহা ও অবসাদ)',
                'Fever in moderate to severe cases (মাঝারি থেকে তীব্র ক্ষেত্রে জ্বর)',
                'Difficulty walking or standing (হাঁটা বা দাঁড়াতে কষ্ট হওয়া)',
                'Deep tissue infection especially in hoof or mouth (খুর বা মুখে গভীর সংক্রমণ)',
            ],

            'navel_ill' => [
                'Swelling and redness at the navel (নাভিতে ফোলা ও লালচে ভাব)',
                'Pain and warmth at the umbilical area (নাভির স্থানে ব্যথা ও গরম অনুভূতি)',
                'Discharge of pus or foul-smelling fluid from navel (নাভি থেকে পুঁজ বা দুর্গন্ধযুক্ত তরল বের হওয়া)',
                'Fever and depression in calves (বাছুরে জ্বর ও অবসাদ)',
                'Loss of appetite and weakness (খাবারে অনীহা ও দুর্বলতা)',
                'Swollen joints in severe cases due to spread of infection (সংক্রমণ ছড়ালে জয়েন্টে ফোলা)',
                'Septicemia signs in advanced cases (গুরুতর ক্ষেত্রে রক্তে সংক্রমণের লক্ষণ)',
            ],


            'septicemia' => [
                'Sudden high fever or sometimes low body temperature (হঠাৎ উচ্চ জ্বর বা শরীরের তাপমাত্রা কমে যাওয়া)',
                'Severe depression and weakness (তীব্র অবসাদ ও দুর্বলতা)',
                'Loss of appetite (খাবারে অনীহা)',
                'Rapid breathing and heart rate (দ্রুত শ্বাস-প্রশ্বাস ও হৃদস্পন্দন)',
                'Cold extremities (হাত-পা ঠান্ডা হয়ে যাওয়া)',
                'Pale or congested mucous membranes (মাড়ি ও চোখ ফ্যাকাশে বা লালচে হওয়া)',
                'Dehydration and collapse (পানিশূন্যতা ও হঠাৎ পড়ে যাওয়া)',
                'Toxic shock signs (টক্সিক শকের লক্ষণ)',
                'Sudden death in severe cases (গুরুতর ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],


            'bacterial_meningitis' => [
                'Fever and headache (জ্বর ও মাথার ব্যথা)',
                'Stiffness in the neck (গলার কঠিনতা)',
                'Nausea and vomiting (মুখরোগ ও উপকরণ)',
                'Confusion and altered mental status (বিভ্রান্তি ও মানসিক অবস্থার পরিবর্তন)',
                'Seizures (ঘটনা)',
                'Photophobia (আলোকের বিরুদ্ধে সংবেদন)',
            ],

            'actinomycosis' => [
                'Hard swelling of the jaw (চোয়ালে শক্ত ফোলা)',
                'Gradual enlargement of facial bones (মুখের হাড় ধীরে ধীরে বড় হওয়া)',
                'Difficulty chewing and eating (খাবার চিবাতে কষ্ট হওয়া)',
                'Drooling of saliva (অতিরিক্ত লালা ঝরা)',
                'Weight loss and poor body condition (ওজন কমে যাওয়া ও শরীর দুর্বল হওয়া)',
                'Pain in jaw in early stages (শুরুর দিকে চোয়ালে ব্যথা)',
                'Abscess formation with thick pus in some cases (কিছু ক্ষেত্রে পুঁজযুক্ত ফোড়া হওয়া)',
            ],

            'actinobacillosis' => [
                'Hard, swollen and painful tongue (জিহ্বা শক্ত, ফোলা ও ব্যথাযুক্ত হওয়া)',
                'Difficulty chewing and swallowing (খাবার চিবানো ও গিলতে কষ্ট হওয়া)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Loss of appetite (খাবারে অনীহা)',
                'Weight loss and poor body condition (ওজন কমে যাওয়া ও শরীর দুর্বল হওয়া)',
                'Ulceration or nodules on tongue (জিহ্বায় ঘা বা গুটি দেখা দেওয়া)',
                'Difficulty in prehension of feed (খাবার ধরতে সমস্যা হওয়া)',
            ],

            'tetanus' => [
                'Muscle stiffness and rigidity (পেশী শক্ত হয়ে যাওয়া ও জড়তা)',
                'Lockjaw or inability to open mouth (চোয়াল শক্ত হয়ে মুখ খুলতে না পারা)',
                'Neck and body muscle spasms (ঘাড় ও শরীরের পেশীতে খিঁচুনি)',
                'Stiff gait and difficulty walking (কঠিন হাঁটা ও চলাফেরায় সমস্যা)',
                'Hypersensitivity to noise or touch (শব্দ বা স্পর্শে অতিসংবেদনশীলতা)',
                'Fever and sweating in some cases (কিছু ক্ষেত্রে জ্বর ও ঘাম হওয়া)',
                'Convulsions triggered by stimuli (উত্তেজনায় খিঁচুনি শুরু হওয়া)',
                'Difficulty eating and drinking (খাওয়া-দাওয়ায় সমস্যা)',
            ],


            'pinkeye' => [
                'Excessive tearing from eyes (চোখ দিয়ে অতিরিক্ত পানি পড়া)',
                'Redness and inflammation of the eye (চোখ লাল ও প্রদাহ হওয়া)',
                'Cloudiness or opacity of the cornea (চোখের কর্নিয়া ঘোলা হয়ে যাওয়া)',
                'Swelling of eyelids (চোখের পাতা ফুলে যাওয়া)',
                'Sensitivity to light (আলোতে অতিসংবেদনশীলতা)',
                'Eye pain and discomfort (চোখে ব্যথা ও অস্বস্তি)',
                'Reduced vision or temporary blindness (দৃষ্টিশক্তি কমে যাওয়া বা সাময়িক অন্ধত্ব)',
                'Frequent blinking or closing of eyes (বারবার চোখ বন্ধ বা পিটপিট করা)',
            ],

            
            'bacterial_conjunctivitis' => [
                'Redness of the eye (চোখ লাল হয়ে যাওয়া)',
                'Thick yellow or green discharge from eyes (চোখ দিয়ে ঘন হলুদ বা সবুজ পুঁজ বের হওয়া)',
                'Swelling of conjunctiva and eyelids (চোখের ঝিল্লি ও পাতা ফুলে যাওয়া)',
                'Excessive tearing (অতিরিক্ত পানি পড়া)',
                'Sticky eyelids especially after sleep (ঘুম থেকে উঠলে চোখ লেগে থাকা)',
                'Irritation and itching in eyes (চোখে জ্বালা ও চুলকানি)',
                'Sensitivity to light (আলোতে অতিসংবেদনশীলতা)',
                'Mild pain or discomfort in eyes (চোখে হালকা ব্যথা বা অস্বস্তি)',
            ],








            // =========================================================================
            // Parasitic Diseases (পরজীবী রোগ)
            // =========================================================================
            'coccidiosis' => [
                'Foul-smelling diarrhea with blood and mucus (দুর্গন্ধযুক্ত রক্ত ও মিউকাস মিশ্রিত পাতলা পায়খানা)',
                'Tenemus / straining to defecate (পায়খানা করার জন্য কোঁথ পাড়া বা কষ্ট হওয়া)',
                'Rough coat and rapid dehydration (লোম রুক্ষ হওয়া ও শরীর পানিশূন্য হওয়া)',
                'Severe weakness and anemia (তীব্র দুর্বলতা ও রক্তস্বল্পতা)',
            ],
            'babesiosis' => [
                'High body temperature / fever up to 106°F (১০৬°F পর্যন্ত তীব্র জ্বর)',
                'Red water / dark red-brown urine (লাল বা কফি রঙের প্রস্রাব করা)',
                'Severe anemia / pale mucous membranes (তীব্র রক্তাল্পতা ও চোখের চারপাশ ফ্যাকাশে হওয়া)',
                'Jaundice / icterus (চোখ ও চামড়া হলুদ হয়ে যাওয়া)',
                'Rapid breathing and pounding heart rate (দ্রুত শ্বাস নেওয়া ও বুক ধড়ফড় করা)',
            ],
            'theileriosis' => [
                'High fever and swelling of superficial lymph nodes (তীব্র জ্বর এবং গলার চারপাশের গ্ল্যান্ড ফুলে যাওয়া)',
                'Anemia and weakness (রক্তস্বল্পতা এবং দুর্বলতা)',
                'Lachrymation / watery eyes (চোখ দিয়ে অনবরত পানি পড়া)',
                'Petechiae / small blood spots on eyes and gums (চোখের সাদা অংশে বা মাড়িতে ছোট লাল রক্তের দাগ)',
                'Rapid emaciation (দ্রুত শরীর শুকিয়ে যাওয়া)',
            ],
            'trypanosomiasis' => [
                'Intermittent fever (পর্যায়ক্রমিক বা ছেড়ে ছেড়ে জ্বর আসা)',
                'Anaemia and progressive loss of condition (রক্তস্বল্পতা ও দিন দিন শরীরের অবস্থা খারাপ হওয়া)',
                'Lethargy and dullness (ঝিমুনি এবং নিস্তেজ ভাব)',
                'Swelling of the limbs and brisket area (পা এবং বুকের নিচের অংশ ফুলে যাওয়া)',
                'Urticarial plaques / skin plaques (চামড়ায় চাকা চাকা দাগ বা ফোলা দেখা দেওয়া)',
            ],

            // =========================================================================
            //  Metabolic Diseases (মেটাবলিক রোগ)
            // =========================================================================
            'milkfever' => [
                'Muscle tremors and excitement initially (প্রথম পর্যায়ে পেশীর কাঁপুনি ও অস্থিরতা)',
                'Sternal recumbency with head tucked into the flank (বুক ভর দিয়ে শুয়ে পড়া এবং মাথা পেছনের পেটের দিকে বাঁকিয়ে রাখা)',
                'Subnormal body temperature / cold extremities (শরীরের তাপমাত্রা স্বাভাবিকের চেয়ে কমে যাওয়া এবং কান-পা ঠান্ডা হওয়া)',
                'Lateral recumbency / unable to stand or sit up (কাত হয়ে শুয়ে পড়া এবং সম্পূর্ণ অচল হয়ে যাওয়া)',
                'Suppression of defecation and urination (প্রস্রাব-পায়খানা বন্ধ হয়ে যাওয়া)',
            ],
            'ketosis' => [
                'Gradual reduction in appetite, specifically refusing grain/concentrate (ধীরে ধীরে ক্ষুধামন্দা, বিশেষ করে দানাদার খাদ্য খেতে না চাওয়া)',
                'Sharp decline in milk production (দুধের উৎপাদন মারাত্মকভাবে কমে যাওয়া)',
                'Distinct sweet, fruity odor of acetone in breath, milk, or urine (নিশ্বাস, দুধ বা প্রস্রাবে মিষ্টি ফলের মতো বা অ্যাসিটোনের গন্ধ পাওয়া)',
                'Rapid loss of body condition / weight (দ্রুত শরীর শুকিয়ে ওজন কমে যাওয়া)',
                'Nervous signs like head pressing or aimless wandering in some cases (কিছু ক্ষেত্রে মাথা দেয়ালে গুঁজে রাখা বা উদ্দেশ্যহীনভাবে ঘোরাঘুরি করা)',
            ],
            'hypocalcemia' => [
                'Inability to support body weight / weakness in legs (শরীরের ওজন ধরে রাখতে না পারা / পায়ের দুর্বলতা)',
                'Incoordination and staggering while walking (হাঁটার সময় ভারসাম্যহীনতা ও দুলতে থাকা)',
                'Dulled senses and depression (চেতনা কমে যাওয়া এবং নিস্তেজ ভাব)',
                'Flaccid paralysis of muscles (পেশী একদম ঢিলে ও অবশ হয়ে যাওয়া)',
            ],
            'grass_tetany' => [
                'Extreme nervousness, restlessness, and excitability (অতিরিক্ত ছটফটানি, অস্থিরতা ও উত্তেজিত ভাব)',
                'Twitching of facial muscles and eyelids (মুখের পেশী ও চোখের পাতার কাঁপুনি)',
                'Stiff-legged, prancing gait (পা শক্ত করে বা লাফিয়ে লাফিয়ে হাঁটা)',
                'Violent convulsions and tetanic spasms (তীব্র খিঁচুনি ও শরীর ধনুকের মতো শক্ত হয়ে যাওয়া)',
                'Loud, pounding heartbeat (হৃদস্পন্দনের আওয়াজ বাইরে থেকে স্পষ্ট বোঝা যাওয়া)',
            ],
            'acidosis' => [
                'Complete loss of appetite / anorexia (সম্পূর্ণ ক্ষুধামন্দা / খাবার দাবার বন্ধ করা)',
                'Severe dehydration and sunken eyes (তীব্র পানিশূন্যতা ও চোখ কোটরে বসে যাওয়া)',
                'Watery, sour-smelling, greyish diarrhea (পানির মতো দুর্গন্ধযুক্ত ধূসর বর্ণের পাতলা পায়খানা)',
                'Rumen stasis / no stomach movement (পেট বা রুমেন স্তব্ধ হয়ে যাওয়া/ফাঁপা)',
                'Laminitis / warm hooves and shifting lameness (খুরে ব্যথা ও দাঁড়াতে কষ্ট হওয়া)',
            ],
            'alkalosis' => [
                'Dullness, depression, and lethargy (ঝিমুনি, অবসাদ ও নিস্তেজ ভাব)',
                'Bloat or mild rumen distension (পেট ফাঁপা বা গ্যাস জমা)',
                'Dehydration and poor rumen motility (পানিশূন্যতা এবং পেটের হজমপ্রক্রিয়া ধীর হওয়া)',
                'Grinding of teeth (দাঁত কিড়মিড় করা)',
            ],
            'fatty_liver' => [
                'Occurs post-calving with rapid weight loss (প্রসবের পরপরই দ্রুত অতিরিক্ত ওজন কমে যাওয়া)',
                'Severe depression and weakness (তীব্র অবসাদ ও শরীর দুর্বল হয়ে পড়া)',
                'Decreased milk yield and low dry matter intake (দুধের উৎপাদন কমা এবং শুকনা খাবার না খাওয়া)',
                'Poor response to standard ketosis treatments (সাধারণ কিটোসিসের চিকিৎসায় ভালো না হওয়া)',
            ],
            'downer_cow' => [
                'Prolonged recumbency / unable to rise for more than 24 hours (২৪ ঘণ্টার বেশি সময় ধরে শুয়ে থাকা, কিছুতেই দাঁড়াতে না পারা)',
                'Alert and bright expression but physically helpless (চোখ-মুখ সতেজ থাকলেও শরীর অচল হয়ে পড়ে থাকা)',
                'Crawling on knees or forelimbs (হাঁটু বা সামনের পায়ের ওপর ভর দিয়ে ঘষটে চলার চেষ্টা)',
                'Ischemic muscle necrosis / swelling in hindquarters (দীর্ঘক্ষণ শুয়ে থাকায় পেছনের পায়ের পেশী ফুলে শক্ত হয়ে যাওয়া)',
            ],

            // =========================================================================
            //  Toxicological Diseases (বিষক্রিয়াজনিত রোগ)
            // =========================================================================
            'nitrate_poisoning' => [
                'Chocolate-brown colored blood and mucous membranes (রক্ত এবং মাড়ি/চোখের চারপাশ চকোলেট-বাদামী রঙের হয়ে যাওয়া)',
                'Severe dyspnea / rapid, gasping breathing (তীব্র হাঁপানির মতো দ্রুত শ্বাস-প্রশ্বাস)',
                'Rapid, weak pulse (দ্রুত কিন্তু দুর্বল নাড়ির স্পন্দন)',
                'Staggering gait and muscle tremors (ভারসাম্যহীনভাবে হাঁটা এবং শরীরে কাঁপুনি)',
                'Sudden collapse and death (হঠাৎ মাটিতে পড়ে যাওয়া ও মৃত্যু)',
            ],
            'urea_poisoning' => [
                'Severe abdominal pain and bellowing (পেটে তীব্র ব্যথা ও ব্যথায় চিৎকার করা বা ডাকা)',
                'Excessive salivation and frothing at the mouth (অতিরিক্ত লালা ঝরা এবং মুখে ফেনা ওঠা)',
                'Bloat / acute rumen tympany (হঠাৎ তীব্র পেট ফেঁপে যাওয়া)',
                'Severe muscle tremors and shivering (তীব্র পেশীর কাঁপুনি ও কাঁপন)',
                'Polyuria / frequent urination (ঘন ঘন প্রস্রাব করা)',
            ],
            'lead_poisoning' => [
                'Blindness / walking into walls or fences (অন্ধত্ব / দেয়াল বা বেড়ার সাথে ধাক্কা খাওয়া)',
                'Champing of jaws and foaming at mouth (মুখ বা চোয়াল অনবরত চিবানোর মতো করা এবং ফেনা তোলা)',
                'Convulsions and aimless circling (খিঁচুনি হওয়া এবং গোল হয়ে ঘুরতে থাকা)',
                'Hyper-excitability or mania (অতিরিক্ত উত্তেজনা বা উন্মাদনা)',
            ],
            'pesticide_poisoning' => [
                'Profuse salivation, lacrimation, and urination (অতিরিক্ত লালা, চোখ দিয়ে পানি পড়া এবং ঘন ঘন প্রস্রাব)',
                'Severe watery diarrhea and colic (তীব্র পাতলা পায়খানা ও পেটে মোচড় বা ব্যথা)',
                'Constricted pupils / miosis (চোখের মণি একদম ছোট হয়ে যাওয়া)',
                'Muscular fasciculations and twitching (পেশীর উপরিভাগ কাঁপতে থাকা)',
                'Respiratory failure (শ্বাস বন্ধ হয়ে আসা)',
            ],
            'plant_toxicity' => [
                'Gastroenteritis / vomiting or diarrhea (পেটের গোলযোগ, বমি বা পাতলা পায়খানা)',
                'Photosensitization / sunburn-like skin lesions on white skin areas (রোদে চামড়া পুড়ে যাওয়ার মতো ঘা হওয়া)',
                'Nervous symptoms, paralysis, or incoordination (স্নায়বিক সমস্যা, অবশতা বা চলাফেরায় নিয়ন্ত্রণ হারানো)',
                'Sudden heart failure or collapse (হঠাৎ হার্ট ফেইলর হওয়া বা নিস্তেজ হয়ে পড়া)',
            ],

            'arsenic_poisoning' => [
                'Severe diarrhea often with blood (তীব্র ডায়রিয়া, অনেক সময় রক্তসহ)',
                'Abdominal pain and discomfort (পেটে ব্যথা ও অস্বস্তি)',
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Weakness and depression (দুর্বলতা ও নিস্তেজ অবস্থা)',
                'Dehydration due to fluid loss (তরল ক্ষতির কারণে পানিশূন্যতা)',
                'Tremors or muscle twitching (মাংসপেশির কাঁপুনি বা খিঁচুনি)',
                'Rapid weight loss (দ্রুত ওজন কমে যাওয়া)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'In severe cases, collapse and death (গুরুতর ক্ষেত্রে অচেতন হয়ে পড়া ও মৃত্যু)',
            ],

            'fluoride_poisoning' => [
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Weight loss and poor body condition (ওজন কমে যাওয়া ও দুর্বল শরীরের অবস্থা)',
                'Stiffness in joints (জয়েন্ট শক্ত হয়ে যাওয়া)',
                'Lameness or difficulty walking (হাঁটতে কষ্ট হওয়া বা খুঁড়িয়ে হাঁটা)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Dental problems such as brown or chalky teeth (দাঁতে বাদামী দাগ বা দুর্বল দাঁত)',
                'Bone deformities in chronic cases (দীর্ঘমেয়াদে হাড় বিকৃতি)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Decreased feed intake (খাদ্য গ্রহণ কমে যাওয়া)',
                'General weakness and poor growth (সাধারণ দুর্বলতা ও বৃদ্ধি কমে যাওয়া)',
            ],

            'copper_toxicity' => [
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Depression and weakness (নিস্তেজতা ও দুর্বলতা)',
                'Jaundice or yellowing of eyes and mucous membranes (চোখ ও মিউকাস ঝিল্লি হলুদ হয়ে যাওয়া)',
                'Dark or red-brown urine (গাঢ় লাল বা বাদামী রঙের প্রস্রাব)',
                'Anemia due to red blood cell destruction (রক্তাল্পতা, লোহিত রক্তকণিকা ভেঙে যাওয়া)',
                'Rapid breathing and increased heart rate (দ্রুত শ্বাস-প্রশ্বাস ও হৃদস্পন্দন বৃদ্ধি)',
                'Diarrhea in some cases (কিছু ক্ষেত্রে ডায়রিয়া)',
                'Liver damage signs (লিভার ক্ষতির লক্ষণ)',
                'Sudden collapse in acute cases (হঠাৎ অচেতন হয়ে পড়া)',
                'Death in severe untreated cases (চিকিৎসা না হলে মৃত্যু)',
            ],

            'selenium_toxicity' => [
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Depression and weakness (নিস্তেজতা ও দুর্বলতা)',
                'Hair loss or rough hair coat (লোম ঝরে যাওয়া বা রুক্ষ লোম)',
                'Hoof deformities and lameness (খুর বিকৃতি ও খুঁড়িয়ে হাঁটা)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Difficulty breathing in severe cases (গুরুতর ক্ষেত্রে শ্বাসকষ্ট)',
                'Diarrhea or digestive upset (ডায়রিয়া বা হজমের সমস্যা)',
                'Weight loss (ওজন কমে যাওয়া)',
                'Foul breath odor (দুর্গন্ধযুক্ত শ্বাস)',
                'Sudden death in acute toxicity (তীব্র বিষক্রিয়ায় হঠাৎ মৃত্যু)',
            ],

            'botulism' => [
                'Progressive muscle weakness (ধীরে ধীরে মাংসপেশির দুর্বলতা)',
                'Difficulty standing or walking (দাঁড়াতে বা হাঁটতে কষ্ট হওয়া)',
                'Flaccid paralysis starting from hind limbs (পেছনের পা থেকে নরম প্যারালাইসিস শুরু হওয়া)',
                'Drooling or excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Difficulty swallowing (খেতে বা গিলতে সমস্যা হওয়া)',
                'Reduced tongue and jaw movement (জিহ্বা ও চোয়ালের নড়াচড়া কমে যাওয়া)',
                'Recumbency (unable to rise) (শুয়ে পড়া এবং উঠতে না পারা)',
                'Normal body temperature in most cases (বেশিরভাগ ক্ষেত্রে স্বাভাবিক তাপমাত্রা)',
                'Respiratory difficulty in severe cases (গুরুতর অবস্থায় শ্বাসকষ্ট)',
                'Sudden death due to respiratory failure (শ্বাসযন্ত্র বন্ধ হয়ে হঠাৎ মৃত্যু)',
            ],

            'mycotoxin_poisoning' => [
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Reduced weight gain or rapid weight loss (ওজন বৃদ্ধি কমে যাওয়া বা দ্রুত ওজন কমে যাওয়া)',
                'Decreased milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Diarrhea or digestive disturbance (ডায়রিয়া বা হজমের সমস্যা)',
                'Weakness and lethargy (দুর্বলতা ও নিস্তেজতা)',
                'Immune suppression leading to frequent infections (রোগ প্রতিরোধ ক্ষমতা কমে যাওয়া ও বারবার সংক্রমণ)',
                'Reproductive problems such as infertility or abortion (প্রজনন সমস্যা যেমন বন্ধ্যাত্ব বা গর্ভপাত)',
                'Liver damage signs (লিভারের ক্ষতির লক্ষণ)',
                'Poor coat condition (লোম রুক্ষ ও খারাপ হয়ে যাওয়া)',
                'In severe cases, death (গুরুতর অবস্থায় মৃত্যু)',
            ],

            'aflatoxin_poisoning' => [
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Poor growth rate in young animals (বাচ্চা পশুর বৃদ্ধি কমে যাওয়া)',
                'Liver damage and enlargement (লিভার ক্ষতিগ্রস্ত ও বড় হয়ে যাওয়া)',
                'Jaundice or yellowing of eyes (চোখ ও শরীর হলুদ হয়ে যাওয়া)',
                'Diarrhea or digestive disturbances (ডায়রিয়া বা হজমের সমস্যা)',
                'Weakness and lethargy (দুর্বলতা ও নিস্তেজতা)',
                'Immune suppression leading to frequent infections (রোগ প্রতিরোধ ক্ষমতা কমে যাওয়া)',
                'Poor feed conversion efficiency (খাদ্যকে শক্তিতে রূপান্তর কমে যাওয়া)',
                'In severe cases, sudden death (গুরুতর অবস্থায় হঠাৎ মৃত্যু)',
            ],

            'cyanide_poisoning' => [
                'Sudden onset of severe breathing difficulty (হঠাৎ তীব্র শ্বাসকষ্ট শুরু হওয়া)',
                'Bright red or cherry-colored blood (রক্ত উজ্জ্বল লাল/চেরি রঙের হওয়া)',
                'Excessive salivation (অতিরিক্ত লালা ঝরা)',
                'Muscle tremors and convulsions (মাংসপেশির কাঁপুনি ও খিঁচুনি)',
                'Rapid breathing followed by respiratory failure (দ্রুত শ্বাস নেওয়া এরপর শ্বাস বন্ধ হয়ে যাওয়া)',
                'Restlessness and panic behavior (অস্থিরতা ও অস্বাভাবিক আচরণ)',
                'Weakness and collapse (দুর্বলতা ও হঠাৎ পড়ে যাওয়া)',
                'Dilated pupils (চোখের মণি বড় হয়ে যাওয়া)',
                'Rapid heart rate (হৃদস্পন্দন দ্রুত হওয়া)',
                'Sudden death in acute cases (তীব্র ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],

            'salt_poisoning' => [
                'Excessive thirst (অতিরিক্ত তৃষ্ণা)',
                'Frequent urination (ঘন ঘন প্রস্রাব)',
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Weakness and depression (দুর্বলতা ও নিস্তেজতা)',
                'Diarrhea in some cases (কিছু ক্ষেত্রে ডায়রিয়া)',
                'Dehydration signs (পানিশূন্যতার লক্ষণ)',
                'Muscle tremors or twitching (মাংসপেশির কাঁপুনি বা খিঁচুনি)',
                'Loss of coordination (সমন্বয় হারানো)',
                'Swelling of brain leading to neurological signs (মস্তিষ্ক ফুলে স্নায়বিক সমস্যা)',
                'Seizures and convulsions in severe cases (গুরুতর ক্ষেত্রে খিঁচুনি)',
                'Sudden death in acute toxicity (তীব্র ক্ষেত্রে হঠাৎ মৃত্যু)',
            ],

            'urea_overdose_toxicity' => [
                'Sudden bloating and ruminal tympany (হঠাৎ পেট ফাঁপা বা রুমেন ব্লোট)',
                'Excessive salivation and frothing at mouth (অতিরিক্ত লালা ও মুখে ফেনা)',
                'Muscle tremors and stiffness (মাংসপেশির কাঁপুনি ও শক্ত হয়ে যাওয়া)',
                'Rapid and labored breathing (দ্রুত ও কষ্টকর শ্বাস-প্রশ্বাস)',
                'Restlessness and anxiety (অস্থিরতা ও অস্বাভাবিক আচরণ)',
                'Loss of coordination and weakness (সমন্বয় হারানো ও দুর্বলতা)',
                'Elevated heart rate (হৃদস্পন্দন দ্রুত হওয়া)',
                'Diarrhea in some cases (কিছু ক্ষেত্রে ডায়রিয়া)',
                'Strong ammonia smell from breath (শ্বাসে তীব্র অ্যামোনিয়ার গন্ধ)',
                'Collapse and death in severe cases (গুরুতর ক্ষেত্রে অচেতন হয়ে মৃত্যু)',
            ],



            // Reproductive Diseases
            'ovarian_cysts' => [
                'Irregular or prolonged estrus cycles (অনিয়মিত বা দীর্ঘস্থায়ী গর্ভধারণ চক্র)',
                'Abdominal distension (পেট ফুলে যাওয়া)',
                'Infertility or reduced fertility (বন্ধ্যাত্ব বা প্রজনন ক্ষমতা হ্রাস)',
                'Nymphomania / excessive mounting behavior (অতিরিক্ত যৌন আচরণ)',
                'Anestrus / complete absence of estrus (গর্ভধারণ চক্রিয়ায় সম্পূর্ণ অনুপস্থিতি)',
            ],

            'anestrus' => [
                'No signs of heat (হিটের কোনো লক্ষণ দেখা যায় না)',
                'Failure to come into estrus after puberty (বয়ঃসন্ধির পরও হিটে না আসা)',
                'No mounting behavior (অন্য পশুর উপর উঠতে না চাওয়া)',
                'No standing heat (স্ট্যান্ডিং হিট না দেখা)',
                'Difficulty conceiving (গর্ভধারণে সমস্যা)',
                'Long interval after calving without heat (বাচ্চা প্রসবের পর দীর্ঘ সময় হিট না আসা)',
                'Inactive ovaries (ডিম্বাশয়ের কার্যকলাপ কমে যাওয়া)',
                'Reduced reproductive performance (প্রজনন ক্ষমতা হ্রাস)',
                'Poor body condition (দুর্বল শারীরিক অবস্থা)',
                'Decreased milk production in some cases (কিছু ক্ষেত্রে দুধ উৎপাদন কমে যাওয়া)',
            ],


            'silent_heat' => [
                'No visible signs of heat (হিটের কোনো বাহ্যিক লক্ষণ দেখা যায় না)',
                'Normal appearance of estrous cycle internally (ভিতরে হিট সাইকেল চললেও বাইরে বোঝা যায় না)',
                'No standing heat behavior (স্ট্যান্ডিং হিট দেখা যায় না)',
                'No mounting or very weak mounting behavior (অন্য গরুর উপর উঠা বা খুব দুর্বল আচরণ)',
                'Clear vaginal mucus is absent or very minimal (যোনি থেকে স্বচ্ছ স্রাব খুব কম বা অনুপস্থিত)',
                'Failure to detect heat by farmer observation (খামারি সাধারণ পর্যবেক্ষণে হিট বুঝতে পারে না)',
                'Ovarian activity may still be normal (ডিম্বাশয় কার্যকর থাকলেও লক্ষণ প্রকাশ পায় না)',
                'Irregular breeding success (গর্ভধারণে অনিয়মিত ফলাফল)',
                'Often detected only by veterinary examination or ultrasound (শুধুমাত্র ভেটেরিনারি পরীক্ষা বা আল্ট্রাসাউন্ডে ধরা পড়ে)',
                'Repeat breeding problem (বারবার ইনসেমিনেশন করেও গর্ভধারণ না হওয়া)',
            ],

            'repeat_breeding' => [
                'Failure to conceive after three or more consecutive services (তিন বা তার বেশি বার ইনসেমিনেশন করার পরও গর্ভধারণ না হওয়া)',
                'Regular estrous cycle but no pregnancy (নিয়মিত হিট সাইকেল থাকলেও গর্ভধারণ হয় না)',
                'Normal heat signs but poor conception rate (হিটের স্বাভাবিক লক্ষণ থাকলেও গর্ভধারণের হার কম)',
                'Early embryonic death (গর্ভধারণের খুব শুরুর দিকে ভ্রূণ নষ্ট হয়ে যাওয়া)',
                'Return to heat after insemination (ইনসেমিনেশনের কিছুদিন পর আবার হিটে ফিরে আসা)',
                'No detectable reproductive abnormalities in many cases (অনেক ক্ষেত্রে প্রজনন অঙ্গে দৃশ্যমান সমস্যা থাকে না)',
                'Poor semen quality or timing issues may contribute (খারাপ সিমেন বা ভুল সময়ে ইনসেমিনেশন হওয়া একটি কারণ হতে পারে)',
                'Uterine infection or inflammation (জরায়ুতে সংক্রমণ বা প্রদাহ থাকা)',
                'Nutritional deficiency affecting fertility (পুষ্টিহীনতার কারণে প্রজনন ক্ষমতা কমে যাওয়া)',
                'Hormonal imbalance affecting ovulation (হরমোনের ভারসাম্যহীনতার কারণে ডিম্বপাত ঠিকমতো না হওয়া)',
            ],
            'endometritis' => [
                'Foul-smelling vaginal discharge (দুর্গন্ধযুক্ত যোনি স্রাব)',
                'Purulent or mucopurulent discharge from vagina (পুঁজযুক্ত বা পুঁজ মিশ্রিত স্রাব)',
                'Delayed uterine involution after calving (বাচ্চা প্রসবের পর জরায়ু স্বাভাবিক আকারে ফিরে আসতে দেরি হওয়া)',
                'Irregular or prolonged estrus cycle (অনিয়মিত বা দীর্ঘ হিট সাইকেল)',
                'Repeat breeding problem (বারবার ইনসেমিনেশন করেও গর্ভধারণ না হওয়া)',
                'Reduced conception rate (গর্ভধারণের হার কমে যাওয়া)',
                'Mild fever in some cases (কিছু ক্ষেত্রে হালকা জ্বর দেখা যেতে পারে)',
                'Loss of appetite (খাওয়ার আগ্রহ কমে যাওয়া)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Uterine inflammation detected on veterinary examination (ভেটেরিনারি পরীক্ষায় জরায়ুর প্রদাহ ধরা পড়া)',
            ],

            'retained_placenta' => [
                'Failure of placenta to expel within 12–24 hours after calving (বাচ্চা প্রসবের ১২–২৪ ঘণ্টার মধ্যে ফুল না পড়া)',
                'Visible placenta hanging from the vulva (যোনিপথ থেকে ফুল ঝুলে থাকা দেখা যায়)',
                'Foul-smelling vaginal discharge (দুর্গন্ধযুক্ত যোনি স্রাব)',
                'Fever in affected cow (আক্রান্ত গাভীতে জ্বর দেখা দেওয়া)',
                'Loss of appetite (খাবারের আগ্রহ কমে যাওয়া)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Restlessness or discomfort (অস্বস্তি ও অস্থিরতা দেখা দেওয়া)',
                'Risk of uterine infection (জরায়ুতে সংক্রমণের ঝুঁকি বৃদ্ধি)',
                'Swollen and inflamed uterus (জরায়ু ফুলে যাওয়া বা প্রদাহ হওয়া)',
                'General weakness after calving (প্রসবের পর দুর্বলতা দেখা দেওয়া)',
            ],

            'abortion' => [
                'Premature expulsion of fetus before full term (পূর্ণ গর্ভকাল শেষ হওয়ার আগেই ভ্রূণ বের হয়ে যাওয়া)',
                'Sudden vaginal discharge of blood or fluid (হঠাৎ রক্ত বা তরল যোনি স্রাব)',
                'Loss of pregnancy signs (গর্ভধারণের লক্ষণ হঠাৎ কমে যাওয়া বা হারিয়ে যাওয়া)',
                'Fetal expulsion or dead fetus seen (মৃত বা অপরিণত ভ্রূণ বের হয়ে আসা)',
                'Foul-smelling vaginal discharge after abortion (গর্ভপাতের পর দুর্গন্ধযুক্ত স্রাব)',
                'Restlessness and discomfort in cow (গাভীর অস্থিরতা ও অস্বস্তি)',
                'Fever in infectious abortion cases (সংক্রমণজনিত গর্ভপাত হলে জ্বর দেখা দিতে পারে)',
                'Reduced milk production (দুধ উৎপাদন কমে যাওয়া)',
                'Weakness and loss of appetite (দুর্বলতা ও খাওয়ার আগ্রহ কমে যাওয়া)',
                'Possible repeat breeding after abortion (গর্ভপাতের পর আবার গর্ভধারণে সমস্যা হতে পারে)',
            ],

            'mummified_fetus' => [
                'Death of fetus inside uterus without expulsion (জরায়ুর ভিতরে ভ্রূণ মারা যাওয়া কিন্তু বের না হওয়া)',
                'No external signs of pregnancy complications (বাইরে থেকে কোনো স্পষ্ট সমস্যা বোঝা না যাওয়া)',
                'Absence of fetal movement (ভ্রূণের নড়াচড়া অনুভূত না হওয়া)',
                'Failure to calve at expected gestation period (নির্ধারিত সময়ে প্রসব না হওয়া)',
                'Small or shrunken uterus on examination (পরীক্ষায় ছোট বা সংকুচিত জরায়ু দেখা)',
                'Hard mass detected in uterus on rectal palpation (রেক্টাল পরীক্ষায় জরায়ুতে শক্ত পিণ্ড অনুভব হওয়া)',
                'No signs of infection in early stage (প্রাথমিক অবস্থায় সংক্রমণের লক্ষণ নাও থাকতে পারে)',
                'Absence of normal calving signs (স্বাভাবিক প্রসবের লক্ষণ অনুপস্থিত)',
                'Reduced reproductive performance (প্রজনন ক্ষমতা কমে যাওয়া)',
                'Possible irregular estrus cycles later (পরে অনিয়মিত হিট সাইকেল দেখা যেতে পারে)',
            ],
            'dystocia' => [
                'Prolonged or difficult labor (দীর্ঘ সময় ধরে প্রসব কষ্টকর হওয়া)',
                'Straining without delivery of calf (বাচ্চা না বের হলেও বারবার জোর করা)',
                'Visible calf stuck in birth canal (জন্মনালীতে বাচ্চা আটকে থাকা দেখা যায়)',
                'Incomplete delivery of fetus (ভ্রূণ আংশিকভাবে বের হওয়া)',
                'Excessive restlessness and pain (অত্যধিক অস্থিরতা ও ব্যথা)',
                'Swollen vulva and birth canal (যোনিপথ ও আশেপাশে ফোলা দেখা যায়)',
                'Abnormal fetal presentation (ভ্রূণের ভুল অবস্থান যেমন উল্টো বা পাশ ফিরে থাকা)',
                'Weak or interrupted contractions (জরায়ুর সংকোচন দুর্বল বা অনিয়মিত হওয়া)',
                'Prolonged calving time beyond normal limit (স্বাভাবিক সময়ের চেয়ে বেশি সময় ধরে প্রসব চলা)',
                'Maternal exhaustion (গাভীর অতিরিক্ত ক্লান্তি ও দুর্বলতা)',
            ],
            'pregnancy_toxemia' => [
                'Loss of appetite or complete refusal to eat (খাবারের আগ্রহ কমে যাওয়া বা একদম না খাওয়া)',
                'Sudden weight loss in late pregnancy (গর্ভের শেষ দিকে দ্রুত ওজন কমে যাওয়া)',
                'Weakness and inability to stand for long (দুর্বলতা ও বেশি সময় দাঁড়াতে না পারা)',
                'Depression or dull appearance (নিস্তেজ ও বিষণ্ণ আচরণ)',
                'Reduced movement and lethargy (কম নড়াচড়া ও অলসতা)',
                'Acetone smell in breath (শ্বাসে অ্যাসিটোন/কিটোনের গন্ধ)',
                'Dehydration signs (পানিশূন্যতার লক্ষণ দেখা দেওয়া)',
                'Reduced rumination (জাবর কাটা কমে যাওয়া)',
                'Drop in milk production if lactating (দুধ উৎপাদন কমে যাওয়া)',
                'Possible neurological signs in severe cases (গুরুতর অবস্থায় স্নায়বিক সমস্যা দেখা দিতে পারে)',
            ],

            'uterine_prolapse' => [
                'Uterus completely or partially protruding outside the vulva (জরায়ু সম্পূর্ণ বা আংশিকভাবে যোনিপথ দিয়ে বাইরে বের হয়ে আসা)',
                'Visible red fleshy mass hanging from vulva after calving (প্রসবের পর যোনিপথ থেকে লাল মাংসপিণ্ড ঝুলে থাকা দেখা যায়)',
                'Excessive straining after delivery (প্রসবের পর অতিরিক্ত চাপ দেওয়া বা জোর করা)',
                'Restlessness and pain (অস্থিরতা ও তীব্র ব্যথা)',
                'Swelling and inflammation of exposed uterus (বাইরে বের হওয়া জরায়ু ফুলে যাওয়া ও প্রদাহ হওয়া)',
                'Bleeding from exposed uterine tissue (বাইরে থাকা জরায়ু থেকে রক্তপাত)',
                'Weakness and shock in severe cases (গুরুতর অবস্থায় দুর্বলতা ও শক দেখা দিতে পারে)',
                'Difficulty standing or lying down (দাঁড়ানো বা শোয়ার সময় কষ্ট হওয়া)',
                'Contamination of uterus with dirt or manure (জরায়ু মাটি বা গোবর দ্বারা দূষিত হওয়া)',
                'Reduced milk production after calving (প্রসবের পর দুধ উৎপাদন কমে যাওয়া)',
            ],

            'vaginal_prolapse' => [
                'Protrusion of vaginal tissue outside the vulva (যোনিপথের টিস্যু বাইরে বের হয়ে আসা)',
                'Visible pink or red mass at the vulva opening (যোনিপথে গোলাপি বা লাল মাংসপিণ্ড দেখা যাওয়া)',
                'Most common in late pregnancy (গর্ভের শেষ পর্যায়ে বেশি দেখা যায়)',
                'Increased abdominal pressure due to pregnancy (গর্ভের কারণে পেটে চাপ বৃদ্ধি)',
                'Restlessness and discomfort (অস্বস্তি ও অস্থিরতা)',
                'Straining or repeated pushing (বারবার চাপ দেওয়া বা জোর করা)',
                'Swelling of exposed vaginal tissue (বাইরে বের হওয়া টিস্যু ফুলে যাওয়া)',
                'Difficulty in urination in severe cases (গুরুতর অবস্থায় প্রস্রাবে সমস্যা)',
                'Contamination of prolapsed tissue with dirt or manure (বের হওয়া অংশ মাটি বা গোবর দ্বারা দূষিত হওয়া)',
                'Reduced appetite and weakness in prolonged cases (দীর্ঘ সময় থাকলে খাওয়ার আগ্রহ কমে যাওয়া ও দুর্বলতা)',
            ],

        ];

        foreach ($data as $slug => $symptoms) {
            // Slug ক্যাচ করার ক্ষেত্রে স্ট্রিক্ট ম্যাচিং নিশ্চিত করা হয়েছে
            $disease = Disease::where('slug', $slug)->first();

            if (!$disease) {
                continue;
            }

            foreach ($symptoms as $symptom) {
                Symptom::updateOrCreate(
                    [
                        'disease_id' => $disease->id,
                        'symptom'    => $symptom,
                    ]
                );
            }
        }
    }
}
