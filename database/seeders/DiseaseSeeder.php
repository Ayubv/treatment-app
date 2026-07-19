<?php

namespace Database\Seeders;

use App\Models\Disease;
use Illuminate\Database\Seeder;

class DiseaseSeeder extends Seeder
{
    public function run(): void
    {
        $diseases = [

            [
                'category' => 'Viral Diseases (ভাইরাল রোগ)',
                'items' => [
                    ['name' => 'Lumpy Skin Disease (লাম্পি স্কিন ডিজিজ)', 'slug' => 'lumpy'],
                    ['name' => 'Foot and Mouth Disease (FMD) (মুখ-খুরা রোগ)', 'slug' => 'fmd'],
                    ['name' => 'Bovine Viral Diarrhea (BVD)', 'slug' => 'bvd'],
                    ['name' => 'Bovine Ephemeral Fever (থ্রি ডে সিকনেস)', 'slug' => 'afimeralfever'],
                    ['name' => 'Bovine Leukosis', 'slug' => 'leukosis'],
                    ['name' => 'Bovine Spongiform Encephalopathy (Mad Cow Disease)', 'slug' => 'bse'],
                    ['name' => 'Infectious Bovine Rhinotracheitis (IBR)', 'slug' => 'ibr'],
                    ['name' => 'Rinderpest (গবাদি পশুর প্লেগ)', 'slug' => 'rinderpest'],

                    // 🔥 Already added by you
                    ['name' => 'Parainfluenza-3 (PI3) Infection (প্যারাইনফ্লুয়েঞ্জা-৩ সংক্রমণ)', 'slug' => 'pi3'],
                    ['name' => 'Bovine Coronavirus Infection (করোনাভাইরাস সংক্রমণ)', 'slug' => 'bovine_coronavirus'],
                    ['name' => 'Rotavirus Infection (Calf Diarrhea Virus) (বাছুরের ডায়রিয়া ভাইরাস)', 'slug' => 'rotavirus'],
                    ['name' => 'Bovine Herpesvirus Infection (হারপিস ভাইরাস সংক্রমণ)', 'slug' => 'bovine_herpesvirus'],
                    ['name' => 'Mucosal Disease (BVD complex form)', 'slug' => 'mucosal_disease'],
                    ['name' => 'BRSV Infection (Respiratory Syncytial Virus)', 'slug' => 'brsv'],
                    ['name' => 'Bovine Parvovirus Infection', 'slug' => 'bovine_parvovirus'],
                    ['name' => 'Bovine Papillomavirus Infection', 'slug' => 'bovine_papillomavirus'],

                    // 🔥 More Common Viral Diseases (important additions)
                    ['name' => 'Bluetongue Disease (ব্লুটাং রোগ)', 'slug' => 'bluetongue'],
                    ['name' => 'Rabies (র‌্যাবিস / জলাতঙ্ক)', 'slug' => 'rabies'],
                    ['name' => 'Cowpox (কাউপক্স)', 'slug' => 'cowpox'],
                    ['name' => 'Malignant Catarrhal Fever (ম্যালিগন্যান্ট ক্যাটারাল ফিভার)', 'slug' => 'mcf'],
                    ['name' => 'Epizootic Hemorrhagic Disease (EHD)', 'slug' => 'ehd'],
                    ['name' => 'Bovine Adenovirus Infection', 'slug' => 'bovine_adenovirus'],
                    ['name' => 'Bovine Enteric Viral Infection', 'slug' => 'bovine_enteric_virus'],
                    ['name' => 'Coronavirus Calf Diarrhea Complex', 'slug' => 'calf_coronavirus_complex'],
                    ['name' => 'Calf Viral Pneumonia Syndrome', 'slug' => 'calf_viral_pneumonia'],
                    ['name' => 'Vesicular Stomatitis (ভেসিকুলার স্টোমাটাইটিস)', 'slug' => 'vesicular_stomatitis'],

                    // Rare but useful in AI dataset
                    ['name' => 'Bovine Immunodeficiency-like Virus Infection', 'slug' => 'bovine_immunodeficiency_like'],
                    ['name' => 'Jembrana Disease-like Syndrome', 'slug' => 'jembrana_like'],
                ]
            ],



            //  Bacterial Diseases (ব্যাকটেরিয়াজনিত রোগ)

            [
                'category' => 'Bacterial Diseases (ব্যাকটেরিয়াজনিত রোগ)',
                'items' => [

                    // Major Infectious Bacterial Diseases
                    ['name' => 'Anthrax (অ্যানথ্রাক্স)', 'slug' => 'anthrax'],
                    ['name' => 'Black Quarter (BQ) (ব্ল্যাক কোয়ার্টার)', 'slug' => 'bq'],
                    ['name' => 'Blackleg (ব্ল্যাকলেগ)', 'slug' => 'blackleg'],
                    ['name' => 'Hemorrhagic Septicemia (HS) (হেমোরেজিক সেপটিসেমিয়া)', 'slug' => 'hs'],
                    ['name' => 'Brucellosis (ব্রুসেলোসিস)', 'slug' => 'brucellosis'],
                    ['name' => 'Leptospirosis (লেপ্টোস্পাইরোসিস)', 'slug' => 'leptospirosis'],
                    ['name' => 'Listeriosis (লিস্টেরিওসিস)', 'slug' => 'listeriosis'],
                    ['name' => 'Salmonellosis (সালমোনেলোসিস)', 'slug' => 'salmonellosis'],
                    ['name' => 'Pasteurellosis (পাস্তুরেলোসিস)', 'slug' => 'pasteurellosis'],
                    ['name' => 'Tuberculosis (গবাদি পশুর যক্ষ্মা)', 'slug' => 'tuberculosis'],
                    ['name' => 'Johne’s Disease (জোন ডিজিজ)', 'slug' => 'johnes'],

                    // Digestive Diseases
                    ['name' => 'Colibacillosis (E. coli Infection) (ই. কোলাই সংক্রমণ)', 'slug' => 'colibacillosis'],
                    ['name' => 'Calf Scour (বাছুরের ডায়রিয়া)', 'slug' => 'calf_scour'],
                    ['name' => 'Enterotoxemia (এন্টারোটক্সেমিয়া)', 'slug' => 'enterotoxemia'],
                    ['name' => 'Bacterial Enteritis (ব্যাকটেরিয়াজনিত অন্ত্রের প্রদাহ)', 'slug' => 'bacterial_enteritis'],

                    // Respiratory Diseases
                    ['name' => 'Bacterial Pneumonia (ব্যাকটেরিয়াল নিউমোনিয়া)', 'slug' => 'pneumonia'],
                    ['name' => 'Necrotic Laryngitis (Calf Diphtheria) (ক্যালফ ডিপথেরিয়া)', 'slug' => 'necrotic_laryngitis'],
                    ['name' => 'Bacterial Rhinitis (ব্যাকটেরিয়াজনিত নাসিকাপ্রদাহ)', 'slug' => 'bacterial_rhinitis'],

                    // Reproductive Diseases
                    ['name' => 'Metritis (জরায়ুর গভীর প্রদাহ)', 'slug' => 'metritis'],
                    ['name' => 'Pyometra (পায়োমেট্রা)', 'slug' => 'piometra'],
                    ['name' => 'Campylobacteriosis (ভিব্রিওসিস)', 'slug' => 'campylobacteriosis'],
                    ['name' => 'Chlamydial Abortion (ক্ল্যামাইডিয়াজনিত গর্ভপাত)', 'slug' => 'chlamydial_abortion'],

                    // Udder Diseases
                    ['name' => 'Mastitis (স্তন প্রদাহ)', 'slug' => 'mastitis'],
                    ['name' => 'Septic Mastitis (তীব্র সংক্রমণজনিত মাস্টাইটিস)', 'slug' => 'septic_mastitis'],
                    ['name' => 'Gangrenous Mastitis (গ্যাংগ্রিনাস মাস্টাইটিস)', 'slug' => 'gangrenous_mastitis'],

                    // Skin & Soft Tissue Diseases
                    ['name' => 'Dermatophilosis (ডার্মাটোফিলোসিস)', 'slug' => 'dermatophilosis'],
                    ['name' => 'Abscess (পুঁজযুক্ত ফোড়া)', 'slug' => 'abscess'],
                    ['name' => 'Cellulitis (সেলুলাইটিস)', 'slug' => 'cellulitis'],

                    // Foot Diseases
                    ['name' => 'Foot Rot (খুর পচা রোগ)', 'slug' => 'foot_rot'],
                    ['name' => 'Necrobacillosis (নেক্রোব্যাসিলোসিস)', 'slug' => 'necrobacillosis'],

                    // Calf Diseases
                    ['name' => 'Navel Ill / Omphalitis (নাভির সংক্রমণ)', 'slug' => 'navel_ill'],
                    ['name' => 'Septicemia (রক্তে ব্যাকটেরিয়াল সংক্রমণ)', 'slug' => 'septicemia'],
                    ['name' => 'Bacterial Meningitis (ব্যাকটেরিয়াজনিত মেনিনজাইটিস)', 'slug' => 'bacterial_meningitis'],

                    // Oral Diseases
                    ['name' => 'Actinomycosis (Lumpy Jaw) (লাম্পি জ-চোয়ালের রোগ)', 'slug' => 'actinomycosis'],
                    ['name' => 'Actinobacillosis (Wooden Tongue) (কাঠের জিহ্বা রোগ)', 'slug' => 'actinobacillosis'],

                    // Nervous System Diseases
                    ['name' => 'Tetanus (ধনুষ্টঙ্কার)', 'slug' => 'tetanus'],

                    // Eye Diseases
                    ['name' => 'Pinkeye (সংক্রামক চোখের রোগ)', 'slug' => 'pinkeye'],
                    ['name' => 'Bacterial Conjunctivitis (ব্যাকটেরিয়াজনিত চোখের প্রদাহ)', 'slug' => 'bacterial_conjunctivitis'],
                ]
            ],

            //  Parasitic/Protozoal Diseases (পরজীবী রোগ)

            [
                'category' => 'Parasitic Diseases (পরজীবী রোগ)',
                'items' => [
                    ['name' => 'Coccidiosis (ককসিডিওসিস)', 'slug' => 'coccidiosis'],
                    ['name' => 'Bovine Babesiosis (বেবেসিওসিস)', 'slug' => 'babesiosis'],
                    ['name' => 'Theileriosis (থাইলেরিওসিস)', 'slug' => 'theileriosis'],
                    ['name' => 'Trypanosomiasis (নাগানা রোগ)', 'slug' => 'trypanosomiasis'],
                    ['name' => 'Anaplasmosis (অ্যানাপ্লাজমোসিস)', 'slug' => 'anaplasmosis'],

                    // Protozoal Diseases
                    ['name' => 'Giardiasis (জিয়ার্ডিয়াসিস)', 'slug' => 'giardiasis'],
                    ['name' => 'Cryptosporidiosis (ক্রিপ্টোস্পোরিডিওসিস)', 'slug' => 'cryptosporidiosis'],
                    ['name' => 'Neosporosis (নিওস্পোরোসিস)', 'slug' => 'neosporosis'],
                    ['name' => 'Sarcocystosis (সারকোসিস্টোসিস)', 'slug' => 'sarcocystosis'],

                    // Liver & Stomach Flukes
                    ['name' => 'Fascioliasis (Liver Fluke Disease) (লিভার ফ্লুক রোগ)', 'slug' => 'fascioliasis'],
                    ['name' => 'Paramphistomiasis (Rumen Fluke Infection) (রুমেন ফ্লুক সংক্রমণ)', 'slug' => 'paramphistomiasis'],
                    ['name' => 'Dicrocoeliasis (ল্যান্সেট ফ্লুক রোগ)', 'slug' => 'dicrocoeliasis'],

                    // Gastrointestinal Worms
                    ['name' => 'Haemonchosis (Barber’s Pole Worm) (হেমনকোসিস)', 'slug' => 'haemonchosis'],
                    ['name' => 'Strongylosis (আন্ত্রিক কৃমি সংক্রমণ)', 'slug' => 'strongylosis'],
                    ['name' => 'Toxocariasis (গোল কৃমি সংক্রমণ)', 'slug' => 'toxocariasis'],
                    ['name' => 'Ostertagiosis (ওস্টারটাজিওসিস)', 'slug' => 'ostertagiosis'],
                    ['name' => 'Trichostrongylosis (ট্রাইকোস্ট্রংগাইলোসিস)', 'slug' => 'trichostrongylosis'],
                    ['name' => 'Bunostomiasis (হুকওয়ার্ম সংক্রমণ)', 'slug' => 'bunostomiasis'],
                    ['name' => 'Monieziasis (টেপওয়ার্ম সংক্রমণ)', 'slug' => 'monieziasis'],

                    // Lung Parasites
                    ['name' => 'Lungworm Disease (হাঁপানি কৃমি রোগ)', 'slug' => 'lungworm_disease'],
                    ['name' => 'Dictyocaulosis (ফুসফুসের কৃমি রোগ)', 'slug' => 'dictyocaulosis'],

                    // External Parasites
                    ['name' => 'Mange (Mite Infestation) (মাইট সংক্রমণ)', 'slug' => 'mange'],
                    ['name' => 'Tick Infestation (টিক সংক্রমণ)', 'slug' => 'tick_infestation'],
                    ['name' => 'Lice Infestation (উকুন সংক্রমণ)', 'slug' => 'lice_infestation'],
                    ['name' => 'Flea Infestation (ফ্লি সংক্রমণ)', 'slug' => 'flea_infestation'],
                    ['name' => 'Fly Strike / Myiasis (ম্যাগট রোগ)', 'slug' => 'myiasis'],

                    // Blood Parasites
                    ['name' => 'Ehrlichiosis (এরলিকিওসিস)', 'slug' => 'ehrlichiosis'],
                ]
            ],




            //  Metabolic Diseases (মেটাবলিক রোগ)


            [
                'category' => 'Metabolic Diseases (মেটাবলিক রোগ)',
                'items' => [
                    ['name' => 'Milk Fever (মিল্ক ফিভার / দুধ জ্বর)', 'slug' => 'milkfever'],
                    ['name' => 'Ketosis (কিটোসিস)', 'slug' => 'ketosis'],
                    ['name' => 'Hypocalcemia (ক্যালসিয়াম ঘাটতি রোগ)', 'slug' => 'hypocalcemia'],
                    ['name' => 'Hypomagnesemia / Grass Tetany (ম্যাগনেসিয়াম ঘাটতি / ঘাস টেটানি)', 'slug' => 'grass_tetany'],
                    ['name' => 'Acidosis (অ্যাসিডোসিস)', 'slug' => 'acidosis'],
                    ['name' => 'Alkalosis (অ্যালকালোসিস)', 'slug' => 'alkalosis'],
                    ['name' => 'Fatty Liver Syndrome (ফ্যাটি লিভার সিনড্রোম)', 'slug' => 'fatty_liver'],
                    ['name' => 'Downer Cow Syndrome (অচল গাভী সিনড্রোম)', 'slug' => 'downer_cow'],

                    // Existing
                    ['name' => 'Pregnancy Toxemia (গর্ভকালীন বিষক্রিয়া)', 'slug' => 'pregnancy_toxemia'],
                    ['name' => 'Hypoglycemia (রক্তে শর্করা কমে যাওয়া)', 'slug' => 'hypoglycemia'],
                    ['name' => 'Hypercalcemia (রক্তে ক্যালসিয়াম বেশি হওয়া)', 'slug' => 'hypercalcemia'],
                    ['name' => 'Uremia (কিডনি বিকলজনিত বিষক্রিয়া)', 'slug' => 'uremia'],
                    ['name' => 'Electrolyte Imbalance (ইলেক্ট্রোলাইট ভারসাম্যহীনতা)', 'slug' => 'electrolyte_imbalance'],
                    ['name' => 'Rumen Impaction (রুমেন ব্লক / হজম বন্ধ)', 'slug' => 'rumen_impaction'],
                    ['name' => 'Bloat (Tympany) (পেট ফাঁপা রোগ)', 'slug' => 'bloat'],
                    ['name' => 'Mineral Deficiency Syndrome (খনিজ ঘাটতি রোগ)', 'slug' => 'mineral_deficiency'],
                    ['name' => 'Vitamin Deficiency Disorders (ভিটামিন ঘাটতি রোগ)', 'slug' => 'vitamin_deficiency'],
                    ['name' => 'Postpartum Metabolic Stress Syndrome (প্রসব পরবর্তী মেটাবলিক স্ট্রেস)', 'slug' => 'postpartum_metabolic_stress'],

                    // 🔥 More Common Metabolic Diseases
                    ['name' => 'Rumen Acidosis (রুমেন অ্যাসিডোসিস)', 'slug' => 'rumen_acidosis'],
                    ['name' => 'Rumen Alkalosis (রুমেন অ্যালকালোসিস)', 'slug' => 'rumen_alkalosis'],
                    ['name' => 'Protein Energy Malnutrition (প্রোটিন-শক্তি অপুষ্টি)', 'slug' => 'protein_energy_malnutrition'],
                    ['name' => 'Starvation Syndrome (অনাহারজনিত রোগ)', 'slug' => 'starvation_syndrome'],
                    ['name' => 'Dehydration (পানিশূন্যতা)', 'slug' => 'dehydration'],
                    ['name' => 'Phosphorus Deficiency (ফসফরাসের ঘাটতি)', 'slug' => 'phosphorus_deficiency'],
                    ['name' => 'Copper Deficiency (তামার ঘাটতি)', 'slug' => 'copper_deficiency'],
                    ['name' => 'Zinc Deficiency (জিঙ্কের ঘাটতি)', 'slug' => 'zinc_deficiency'],
                    ['name' => 'Selenium Deficiency (সেলেনিয়ামের ঘাটতি)', 'slug' => 'selenium_deficiency'],
                    ['name' => 'Vitamin A Deficiency (ভিটামিন এ-এর ঘাটতি)', 'slug' => 'vitamin_a_deficiency'],
                    ['name' => 'Vitamin D Deficiency (ভিটামিন ডি-এর ঘাটতি)', 'slug' => 'vitamin_d_deficiency'],
                    ['name' => 'White Muscle Disease (হোয়াইট মাসল ডিজিজ)', 'slug' => 'white_muscle_disease'],
                    ['name' => 'Nutritional Secondary Hyperparathyroidism (পুষ্টিজনিত হাড় ক্ষয় রোগ)', 'slug' => 'secondary_hyperparathyroidism'],
                    ['name' => 'Energy Deficiency Syndrome (শক্তি ঘাটতি সিনড্রোম)', 'slug' => 'energy_deficiency_syndrome'],
                    ['name' => 'Negative Energy Balance (নেগেটিভ এনার্জি ব্যালেন্স)', 'slug' => 'negative_energy_balance'],
                ]
            ],






            //  Toxicological Diseases (বিষক্রিয়াজনিত রোগ)
            [
                'category' => 'Toxicological Diseases (বিষক্রিয়াজনিত রোগ)',
                'items' => [
                    ['name' => 'Nitrate Poisoning (নাইট্রেট বিষক্রিয়া)', 'slug' => 'nitrate_poisoning'],
                    ['name' => 'Urea Poisoning (ইউরিয়া বিষক্রিয়া)', 'slug' => 'urea_poisoning'],
                    ['name' => 'Lead Poisoning (সীসা বিষক্রিয়া)', 'slug' => 'lead_poisoning'],
                    ['name' => 'Pesticide Poisoning (কীটনাশক বিষক্রিয়া)', 'slug' => 'pesticide_poisoning'],
                    ['name' => 'Plant Toxicity (বিষাক্ত গাছের বিষক্রিয়া)', 'slug' => 'plant_toxicity'],

                    ['name' => 'Arsenic Poisoning (আর্সেনিক বিষক্রিয়া)', 'slug' => 'arsenic_poisoning'],
                    ['name' => 'Fluoride Poisoning (ফ্লোরাইড বিষক্রিয়া)', 'slug' => 'fluoride_poisoning'],
                    ['name' => 'Copper Toxicity (তামা বিষক্রিয়া)', 'slug' => 'copper_toxicity'],
                    ['name' => 'Selenium Toxicity (সেলেনিয়াম বিষক্রিয়া)', 'slug' => 'selenium_toxicity'],
                    ['name' => 'Botulism (বটুলিজম বিষক্রিয়া)', 'slug' => 'botulism'],
                    ['name' => 'Mycotoxin Poisoning (ছত্রাকজনিত বিষক্রিয়া)', 'slug' => 'mycotoxin_poisoning'],
                    ['name' => 'Aflatoxin Poisoning (অ্যাফ্লাটক্সিন বিষক্রিয়া)', 'slug' => 'aflatoxin_poisoning'],
                    ['name' => 'Cyanide Poisoning (সায়ানাইড বিষক্রিয়া)', 'slug' => 'cyanide_poisoning'],
                    ['name' => 'Salt Poisoning (লবণ বিষক্রিয়া)', 'slug' => 'salt_poisoning'],
                    ['name' => 'Urea Fertilizer Overdose Toxicity (অতিরিক্ত ইউরিয়া সার বিষক্রিয়া)', 'slug' => 'urea_overdose_toxicity'],

                    // 🔥 More Common Toxicological Diseases

                    ['name' => 'Ammonia Poisoning (অ্যামোনিয়া বিষক্রিয়া)', 'slug' => 'ammonia_poisoning'],

                    ['name' => 'Organophosphate Poisoning (অর্গানোফসফেট বিষক্রিয়া)', 'slug' => 'organophosphate_poisoning'],

                    ['name' => 'Carbamate Poisoning (কার্বামেট বিষক্রিয়া)', 'slug' => 'carbamate_poisoning'],

                    ['name' => 'Nitrite Poisoning (নাইট্রাইট বিষক্রিয়া)', 'slug' => 'nitrite_poisoning'],

                    ['name' => 'Oxalate Poisoning (অক্সালেট বিষক্রিয়া)', 'slug' => 'oxalate_poisoning'],

                    ['name' => 'Moldy Feed Poisoning (পচা/ছত্রাকযুক্ত খাদ্য বিষক্রিয়া)', 'slug' => 'moldy_feed_poisoning'],

                    ['name' => 'Heavy Metal Poisoning (ভারী ধাতু বিষক্রিয়া)', 'slug' => 'heavy_metal_poisoning'],

                    ['name' => 'Mercury Poisoning (পারদ বিষক্রিয়া)', 'slug' => 'mercury_poisoning'],

                    ['name' => 'Zinc Toxicity (জিঙ্ক বিষক্রিয়া)', 'slug' => 'zinc_toxicity'],

                    ['name' => 'Iron Toxicity (আয়রন বিষক্রিয়া)', 'slug' => 'iron_toxicity'],

                    ['name' => 'Snake Bite Toxicity (সাপের বিষক্রিয়া)', 'slug' => 'snake_bite_toxicity'],

                    ['name' => 'Drug Toxicity (ঔষধজনিত বিষক্রিয়া)', 'slug' => 'drug_toxicity'],

                    ['name' => 'Disinfectant Poisoning (জীবাণুনাশক বিষক্রিয়া)', 'slug' => 'disinfectant_poisoning'],

                    ['name' => 'Water Contamination Toxicity (দূষিত পানির বিষক্রিয়া)', 'slug' => 'water_contamination_toxicity'],

                    ['name' => 'Hydrogen Sulfide Poisoning (হাইড্রোজেন সালফাইড বিষক্রিয়া)', 'slug' => 'hydrogen_sulfide_poisoning'],
                ],
            ],

            // Reproductive Diseases (প্রজনন রোগ)

            [
                'category' => 'Reproductive Diseases (প্রজনন রোগ)',
                'items' => [

                    // Estrus & Ovarian Disorders
                    ['name' => 'Ovarian Cysts (ডিম্বাশয়ের সিস্ট)', 'slug' => 'ovarian_cysts'],
                    ['name' => 'Anestrus (হিট না আসা)', 'slug' => 'anestrus'],
                    ['name' => 'Silent Heat (নীরব হিট)', 'slug' => 'silent_heat'],
                    ['name' => 'Repeat Breeding (বারবার প্রজনন ব্যর্থতা)', 'slug' => 'repeat_breeding'],
                    ['name' => 'Ovarian Hypofunction (ডিম্বাশয়ের কার্যক্ষমতা হ্রাস)', 'slug' => 'ovarian_hypofunction'],
                    ['name' => 'Persistent Corpus Luteum (স্থায়ী কর্পাস লুটিয়াম)', 'slug' => 'persistent_corpus_luteum'],

                    // Uterine Diseases
                    ['name' => 'Endometritis (জরায়ুর অভ্যন্তরীণ প্রদাহ)', 'slug' => 'endometritis'],
                    ['name' => 'Metritis (জরায়ুর গভীর প্রদাহ)', 'slug' => 'metritis'],
                    ['name' => 'Pyometra (জরায়ুতে পুঁজ জমা)', 'slug' => 'pyometra'],
                    ['name' => 'Uterine Infection (জরায়ু সংক্রমণ)', 'slug' => 'uterine_infection'],

                    // Pregnancy Disorders
                    ['name' => 'Abortion (গর্ভপাত)', 'slug' => 'abortion'],
                    ['name' => 'Mummified Fetus (মমিফাইড ভ্রূণ)', 'slug' => 'mummified_fetus'],
                    ['name' => 'Pregnancy Toxemia (গর্ভকালীন বিষক্রিয়া)', 'slug' => 'pregnancy_toxemia'],
                    ['name' => 'Hydrops (অতিরিক্ত ভ্রূণ তরল জমা)', 'slug' => 'hydrops'],
                    ['name' => 'Fetal Maceration (ভ্রূণের পচন)', 'slug' => 'fetal_maceration'],

                    // Calving Disorders
                    ['name' => 'Dystocia (কঠিন প্রসব)', 'slug' => 'dystocia'],
                    ['name' => 'Retained Placenta (ফুল না পড়া)', 'slug' => 'retained_placenta'],
                    ['name' => 'Uterine Prolapse (জরায়ু বের হয়ে আসা)', 'slug' => 'uterine_prolapse'],
                    ['name' => 'Vaginal Prolapse (যোনিপথ বের হয়ে আসা)', 'slug' => 'vaginal_prolapse'],
                    ['name' => 'Cervical Prolapse (জরায়ুমুখ বের হয়ে আসা)', 'slug' => 'cervical_prolapse'],

                    // Fertility Disorders
                    ['name' => 'Infertility (বন্ধ্যাত্ব)', 'slug' => 'infertility'],
                    ['name' => 'Subfertility (প্রজনন ক্ষমতা হ্রাস)', 'slug' => 'subfertility'],
                    ['name' => 'Embryonic Death (ভ্রূণের প্রাথমিক মৃত্যু)', 'slug' => 'embryonic_death'],

                    // Male Reproductive Disorders
                    ['name' => 'Orchitis (অণ্ডকোষের প্রদাহ)', 'slug' => 'orchitis'],
                    ['name' => 'Testicular Degeneration (অণ্ডকোষের ক্ষয়)', 'slug' => 'testicular_degeneration'],
                    ['name' => 'Balanoposthitis (লিঙ্গ ও প্রিপিউসের প্রদাহ)', 'slug' => 'balanoposthitis'],
                ]
            ],

        ];

        foreach ($diseases as $group) {
            foreach ($group['items'] as $disease) {

                Disease::updateOrCreate(
                    ['slug' => $disease['slug']],
                    [
                        'name' => $disease['name'],
                        'category' => $group['category'],

                        // Causes (পরামর্শ)

                        'causes' => match ($disease['slug']) {

                            // Metabolic Diseases
                            'hypocalcemia' => "English: Low blood calcium level, usually after calving.\nবাংলা: প্রসবের পর রক্তে ক্যালসিয়াম কমে যায়।",

                            'grass_tetany' => "English: Magnesium deficiency from lush pasture grass.\nবাংলা: সবুজ ঘাসে ম্যাগনেসিয়ামের ঘাটতি।",

                            'acidosis' => "English: Excess grain feeding lowers rumen pH.\nবাংলা: বেশি দানাদার খাবারে রুমেন অ্যাসিড বেড়ে যায়।",

                            'alkalosis' => "English: Excess protein or ammonia imbalance in rumen.\nবাংলা: অতিরিক্ত প্রোটিন/অ্যামোনিয়া ভারসাম্য নষ্ট হয়।",

                            'fatty_liver' => "English: Excess fat accumulation in liver due to negative energy balance.\nবাংলা: শক্তির ঘাটতিতে লিভারে চর্বি জমে যায়।",

                            'downer_cow' => "English: Severe metabolic or mineral imbalance causing inability to stand.\nবাংলা: খনিজ ঘাটতির কারণে গাভী দাঁড়াতে পারে না।",


                            //  Bacterial Diseases
                            'anthrax' => "English: Caused by Bacillus anthracis spores in soil or contaminated feed.\nবাংলা: মাটি ও দূষিত খাদ্যে থাকা Bacillus anthracis স্পোর থেকে সংক্রমণ।",

                            'bq' => "English: Caused by Clostridium chauvoei bacteria entering through wounds or soil.\nবাংলা: ক্ষত বা মাটি থেকে Clostridium chauvoei প্রবেশ করে।",

                            'blackleg' => "English: Caused by Clostridium bacteria affecting muscle tissues.\nবাংলা: Clostridium ব্যাকটেরিয়ার কারণে মাংসপেশীতে সংক্রমণ।",

                            'brucellosis' => "English: Caused by Brucella bacteria spreading via aborted materials.\nবাংলা: গর্ভপাতের উপাদান থেকে Brucella ছড়ায়।",

                            'tuberculosis' => "English: Caused by Mycobacterium bovis through air or contaminated feed.\nবাংলা: বাতাস ও দূষিত খাবারের মাধ্যমে ছড়ায়।",

                            'mastitis' => "English: Caused by bacterial infection entering through teat canal.\nবাংলা: দুধের বোঁটার মাধ্যমে ব্যাকটেরিয়া প্রবেশ করে।",

                            'johnes' => "English: Caused by Mycobacterium avium subspecies paratuberculosis.\nবাংলা: দীর্ঘস্থায়ী অন্ত্রের ব্যাকটেরিয়া সংক্রমণ।",

                            'leptospirosis' => "English: Spread via urine-contaminated water and infected animals.\nবাংলা: প্রস্রাব দূষিত পানি থেকে ছড়ায়।",

                            'piometra' => 'সাধারণত জরায়ুতে (uterus) ব্যাকটেরিয়া প্রবেশ করে সংক্রমণ সৃষ্টি করে। এটি সাধারণত গাভী ও মহিষে দেখা যায়, তবে অন্যান্য গবাদি পশুতেও হতে পারে।',


                            //  Parasitic Diseases
                            'coccidiosis' => "English: Caused by Eimeria parasites in intestines.\nবাংলা: অন্ত্রে Eimeria পরজীবীর সংক্রমণ।",

                            'babesiosis' => "English: Caused by Babesia parasites transmitted by ticks.\nবাংলা: টিকের মাধ্যমে Babesia পরজীবী ছড়ায়।",

                            'theileriosis' => "English: Caused by Theileria parasites transmitted by ticks.\nবাংলা: টিকের মাধ্যমে Theileria পরজীবী ছড়ায়।",

                            'trypanosomiasis' => "English: Caused by Trypanosoma parasites transmitted by biting flies.\nবাংলা: মাছির মাধ্যমে Trypanosoma ছড়ায়।",


                            //  Viral Diseases
                            'lumpy' => "English: Caused by Capripoxvirus transmitted by insects.\nবাংলা: পোকামাকড়ের মাধ্যমে ভাইরাস ছড়ায়।",

                            'fmd' => "English: Caused by Foot-and-Mouth Disease Virus (FMDV).\nবাংলা: FMD ভাইরাস দ্বারা সংক্রমণ।",

                            'bvd' => "English: Caused by Bovine Viral Diarrhea Virus affecting immune system.\nবাংলা: BVD ভাইরাস রোগ প্রতিরোধ ক্ষমতা নষ্ট করে।",

                            'afimeralfever' => "English: Caused by Arbovirus transmitted by insects.\nবাংলা: পোকামাকড়ের মাধ্যমে ভাইরাস ছড়ায়।",

                            'leukosis' => "English: Caused by Bovine Leukemia Virus (BLV).\nবাংলা: BLV ভাইরাস দ্বারা সৃষ্ট রোগ।",

                            'bse' => "English: Caused by prions affecting brain tissue.\nবাংলা: প্রিয়ন দ্বারা মস্তিষ্ক আক্রান্ত হয়।",

                            'ibr' => "English: Caused by Bovine Herpesvirus-1 (BoHV-1).\nবাংলা: হারপিস ভাইরাস দ্বারা শ্বাসতন্ত্র আক্রান্ত হয়।",

                            'rinderpest' => "English: Caused by morbillivirus (eradicated disease).\nবাংলা: মরবিলিভাইরাস দ্বারা সৃষ্ট (বর্তমানে নির্মূল)।",
                            'parainfluenza_3_infection' => 'Parainfluenza-3 Virus (PI3V) দ্বারা এই রোগ হয়। আক্রান্ত পশুর শ্বাসতন্ত্রের স্রাব, কাশি, হাঁচি এবং সরাসরি সংস্পর্শের মাধ্যমে ভাইরাস ছড়িয়ে পড়ে।',


                            

                            //  Toxicological Diseases
                            'urea_poisoning' => "English: Excess urea intake leading to ammonia toxicity.\nবাংলা: অতিরিক্ত ইউরিয়া খেলে অ্যামোনিয়া বিষক্রিয়া।",

                            'lead_poisoning' => "English: Ingestion of lead from paint, batteries or soil.\nবাংলা: রং, ব্যাটারি বা মাটি থেকে সীসা বিষক্রিয়া।",

                            'pesticide_poisoning' => "English: Exposure to organophosphate or chemical pesticides.\nবাংলা: কীটনাশক বিষক্রিয়া।",

                            'plant_toxicity' => "English: Ingestion of poisonous plants like Datura or Lantana.\nবাংলা: বিষাক্ত গাছ খাওয়ার কারণে বিষক্রিয়া।",


                            // Reproductive Diseases
                            'ovarian_cysts' => "English: Hormonal imbalance leading to cyst formation on ovaries.\nবাংলা: হরমোনের ভারসাম্যহীনতার কারণে ডিম্বাশয়ে সিস্ট তৈরি হয়।",

                            'anestrus' => 'অপুষ্টি, শক্তির ঘাটতি, হরমোনের ভারসাম্যহীনতা, ডিম্বাশয়ের কার্যকারিতা হ্রাস, প্রসব-পরবর্তী জটিলতা, জরায়ুর সংক্রমণ এবং দুর্বল ব্যবস্থাপনার কারণে Anestrus দেখা দিতে পারে।',

                            'silent_heat' => 'Silent Heat সাধারণত হরমোনের ভারসাম্যহীনতা, স্ট্রেস, অপুষ্টি, অতিরিক্ত ওজন, বা প্রজনন স্বাস্থ্য সমস্যার কারণে হতে পারে।',

                            'repeat_breeding' => 'Repeat Breeding সাধারণত হরমোনের ভারসাম্যহীনতা, ডিম্বাশয়ের কার্যকারিতা হ্রাস, জরায়ুর সংক্রমণ, বা দুর্বল ব্যবস্থাপনার কারণে হতে পারে।',

                            'pyometra' => 'Pyometra সাধারণত জরায়ুতে ব্যাকটেরিয়া প্রবেশ করে সংক্রমণ সৃষ্টি করে। এটি সাধারণত গাভী ও মহিষে দেখা যায়, তবে অন্যান্য গবাদি পশুতেও হতে পারে।',

                            'endometritis' => 'Endometritis সাধারণত জরায়ুর অভ্যন্তরীণ প্রদাহ যা সাধারণত গর্ভপাত, প্রসবের পর সংক্রমণ, বা জরায়ুর আঘাতের কারণে হতে পারে।',

                            'retained_placenta' => 'Retained Placenta সাধারণত প্রসবের পর প্লাসেন্টার সম্পূর্ণ নিষ্কাশন না হওয়ার কারণে হয়, যা গর্ভপাত, কঠিন প্রসব, বা গর্ভকালীন বিষক্রিয়ার কারণে হতে পারে।',

                            'abortion' => 'Abortion সাধারণত সংক্রমণ, হরমোনের ভারসাম্যহীনতা, টক্সিন, বা গর্ভকালীন বিষক্রিয়া দ্বারা হতে পারে।',

                            'mummified_fetus' => 'Mummified Fetus (মমিফাইড ভ্রূণ) সাধারণত ভ্রূণের মৃত্যুর পর জরায়ুর ভিতরে দীর্ঘ সময় অবস্থান করলে ঘটে। সংক্রমণ, জেনেটিক ত্রুটি, হরমোনের ভারসাম্যহীনতা বা পুষ্টির ঘাটতির কারণে এ সমস্যা দেখা দিতে পারে।',

                            'dystocia' => 'Dystocia (কঠিন প্রসব) সাধারণত বাচ্চার অস্বাভাবিক অবস্থান, বড় আকারের ভ্রূণ, সংকীর্ণ জন্মপথ অথবা জরায়ুর দুর্বল সংকোচনের কারণে হয়ে থাকে।',

                            'pregnancy_toxemia' => 'Pregnancy Toxemia (গর্ভকালীন বিষক্রিয়া) গর্ভাবস্থায় শক্তির ঘাটতি ও বিপাকীয় সমস্যার কারণে হয়। বিশেষ করে শেষ গর্ভকালীন সময়ে পর্যাপ্ত খাদ্য গ্রহণ না করলে এ রোগের ঝুঁকি বৃদ্ধি পায়।',

                            'uterine_prolapse' => 'Uterine Prolapse (জরায়ু বের হয়ে আসা) সাধারণত প্রসবের পর জরায়ুর পেশী দুর্বল হয়ে গেলে বা অতিরিক্ত চাপের কারণে জরায়ু শরীরের বাইরে বের হয়ে আসে।',

                            'vaginal_prolapse' => 'Vaginal Prolapse (যোনিপথ বের হয়ে আসা) সাধারণত গর্ভাবস্থার শেষ দিকে হরমোনজনিত পরিবর্তন, দুর্বল পেশী এবং অতিরিক্ত পেটের চাপের কারণে দেখা যায়।',

                            // Default
                            default => "English: Disease caused by infectious or metabolic imbalance.\nবাংলা: সংক্রমণ বা শারীরিক ভারসাম্যহীনতার কারণে রোগ।"
                        },

                        //  Advice (পরামর্শ)
                        'advice' => match ($disease['slug']) {

                            //  Viral Diseases
                            'lumpy' => "English: Isolate infected animals, control insects and use supportive treatment.\nবাংলা: আক্রান্ত পশু আলাদা করুন ও পোকামাকড় নিয়ন্ত্রণ করুন।",

                            'fmd' => "English: Vaccination, isolation and disinfect environment.\nবাংলা: টিকা দিন, পশু আলাদা রাখুন ও পরিষ্কার রাখুন।",

                            'bvd' => "English: Maintain biosecurity and supportive care.\nবাংলা: বায়োসিকিউরিটি বজায় রাখুন ও সহায়ক চিকিৎসা দিন।",

                            'afimeralfever' => "English: Provide anti-inflammatory treatment and rest.\nবাংলা: বিশ্রাম ও প্রদাহ কমানোর চিকিৎসা দিন।",

                            'leukosis' => "English: No cure, culling infected animals recommended.\nবাংলা: নিরাময় নেই, আক্রান্ত পশু আলাদা বা অপসারণ করুন।",

                            'bse' => "English: No treatment, strict prevention required.\nবাংলা: কোনো চিকিৎসা নেই, প্রতিরোধই মূল।",

                            'ibr' => "English: Vaccination and respiratory support.\nবাংলা: টিকা ও শ্বাসযন্ত্রের সহায়ক চিকিৎসা।",

                            'rinderpest' => "English: Disease eradicated globally.\nবাংলা: এটি বিশ্বব্যাপী নির্মূল হয়েছে।",

                            'parainfluenza_3_infection' => 'আক্রান্ত পশুকে আলাদা রাখুন, পর্যাপ্ত বিশ্রাম ও পরিষ্কার পরিবেশ নিশ্চিত করুন। সেকেন্ডারি ব্যাকটেরিয়াল সংক্রমণ প্রতিরোধে পশুচিকিৎসকের পরামর্শ অনুযায়ী চিকিৎসা দিন। নিয়মিত টিকাদান, সঠিক বায়ুচলাচল এবং বায়োসিকিউরিটি ব্যবস্থা অনুসরণ করলে PI3 সংক্রমণের ঝুঁকি কমানো যায়।',

                            //  Bacterial Diseases
                            'anthrax' => "English: Immediate isolation and veterinary care.\nবাংলা: দ্রুত আলাদা করে চিকিৎসা নিন।",

                            'bq' => "English: Vaccination and antibiotics.\nবাংলা: টিকা ও অ্যান্টিবায়োটিক ব্যবহার করুন।",

                            'blackleg' => "English: Vaccination and wound care.\nবাংলা: টিকা ও ক্ষত পরিষ্কার রাখুন।",

                            'brucellosis' => "English: Remove infected animals and ensure hygiene.\nবাংলা: আক্রান্ত পশু আলাদা করুন ও পরিষ্কার রাখুন।",

                            'tuberculosis' => "English: Separate infected animals immediately.\nবাংলা: আক্রান্ত পশু আলাদা করুন।",

                            'mastitis' => "English: Maintain hygiene during milking and use antibiotics.\nবাংলা: দুধ দোহনের সময় পরিষ্কার রাখুন ও চিকিৎসা নিন।",

                            'johnes' => "English: No cure, culling recommended.\nবাংলা: কোনো নিরাময় নেই, আক্রান্ত পশু অপসারণ করুন।",

                            'leptospirosis' => "English: Clean water, antibiotics and vaccination.\nবাংলা: পরিষ্কার পানি, অ্যান্টিবায়োটিক ও টিকা দিন।",

                            'piometra' => 'আক্রান্ত গাভীকে দ্রুত পশু চিকিৎসকের তত্ত্বাবধানে আনতে হবে। রোগ নির্ণয়ের পর উপযুক্ত অ্যান্টিবায়োটিক ও হরমোন থেরাপি প্রয়োগ করতে হবে। প্রজনন স্বাস্থ্য পরীক্ষা নিয়মিত করতে হবে এবং কৃত্রিম প্রজনন বা প্রাকৃতিক প্রজননের সময় স্বাস্থ্যবিধি মেনে চলতে হবে। প্রসবের পর জরায়ুর সংক্রমণ প্রতিরোধে যথাযথ পরিচর্যা নিশ্চিত করতে হবে।',


                            // Parasitic Diseases
                            'coccidiosis' => "English: Use anticoccidial drugs and clean environment.\nবাংলা: অ্যান্টি-ককসিডিয়াল ওষুধ ও পরিষ্কার পরিবেশ।",

                            'babesiosis' => "English: Anti-parasitic treatment and tick control.\nবাংলা: পরজীবী ওষুধ ও টিক নিয়ন্ত্রণ।",

                            'theileriosis' => "English: Tick control and supportive therapy.\nবাংলা: টিক নিয়ন্ত্রণ ও সহায়ক চিকিৎসা।",

                            'trypanosomiasis' => "English: Use specific antiparasitic drugs.\nবাংলা: নির্দিষ্ট পরজীবী ওষুধ ব্যবহার করুন।",


                            //  Metabolic Diseases
                            'milkfever' => "English: Give calcium injection immediately and nutrition support.\nবাংলা: দ্রুত ক্যালসিয়াম ইনজেকশন ও পুষ্টি দিন।",

                            'ketosis' => "English: Provide glucose and energy-rich feed.\nবাংলা: গ্লুকোজ ও শক্তি সমৃদ্ধ খাবার দিন।",

                            'hypocalcemia' => "English: Calcium therapy and balanced diet.\nবাংলা: ক্যালসিয়াম থেরাপি ও সুষম খাদ্য।",

                            'grass_tetany' => "English: Magnesium supplementation immediately.\nবাংলা: ম্যাগনেসিয়াম সরবরাহ করুন।",

                            'acidosis' => "English: Reduce grain feeding and provide roughage.\nবাংলা: দানাদার খাবার কমান ও ঘাস দিন।",

                            'fatty_liver' => "English: Improve energy balance and feeding management.\nবাংলা: সঠিক খাদ্য ব্যবস্থাপনা করুন।",

                            'downer_cow' => "English: Supportive care and veterinary assistance.\nবাংলা: সহায়ক চিকিৎসা ও ভেটেরিনারি সাহায্য নিন।",


                            //  Toxicological
                            'urea_poisoning' => "English: Immediate vet treatment required.\nবাংলা: দ্রুত চিকিৎসা নিন।",

                            'lead_poisoning' => "English: Remove source and detox therapy.\nবাংলা: বিষের উৎস সরিয়ে ফেলুন।",

                            'pesticide_poisoning' => "English: Activated charcoal and emergency care.\nবাংলা: চারকোল ও জরুরি চিকিৎসা দিন।",

                            'plant_toxicity' => "English: Remove toxic plants immediately.\nবাংলা: বিষাক্ত গাছ সরিয়ে ফেলুন।",

                            // Reproductive Diseases





                            'ovarian_cysts' => "English: Use hormonal therapy (GnRH/hCG), improve nutrition, and consult veterinarian for persistent cases.\nবাংলা: হরমোন থেরাপি (GnRH/hCG) ব্যবহার করুন, পুষ্টি উন্নত করুন এবং দীর্ঘস্থায়ী ক্ষেত্রে ভেটেরিনারির পরামর্শ নিন।",

                            'anestrus' => "English: Improve nutrition, mineral supplementation, and hormonal treatment if needed.\nবাংলা: পুষ্টি উন্নত করুন, মিনারেল সাপ্লিমেন্ট দিন এবং প্রয়োজনে হরমোন চিকিৎসা নিন।",

                            'silent_heat' => "English: Improve heat detection system, nutrition, and hormonal support.\nবাংলা: হিট শনাক্তকরণ ব্যবস্থা উন্নত করুন, পুষ্টি ঠিক করুন এবং হরমোন সাপোর্ট দিন।",

                            'repeat_breeding' => "English: Check semen quality, treat uterine infection, and correct timing of insemination.\nবাংলা: সিমেনের মান পরীক্ষা করুন, জরায়ুর সংক্রমণ চিকিৎসা করুন এবং ইনসেমিনেশনের সঠিক সময় নিশ্চিত করুন।",

                            'endometritis' => "English: Use antibiotics, uterine cleaning, and improve hygiene management.\nবাংলা: অ্যান্টিবায়োটিক ব্যবহার করুন, জরায়ু পরিষ্কার করুন এবং খামারের পরিচ্ছন্নতা বজায় রাখুন।",

                            'retained_placenta' => "English: Do veterinary-assisted removal, use antibiotics, and maintain postpartum hygiene.\nবাংলা: ভেটেরিনারির সহায়তায় অপসারণ করুন, অ্যান্টিবায়োটিক ব্যবহার করুন এবং প্রসব পরবর্তী পরিচ্ছন্নতা বজায় রাখুন।",

                            'abortion' => "English: Isolate animal, identify cause, treat infection, and ensure vaccination.\nবাংলা: পশুকে আলাদা রাখুন, কারণ নির্ণয় করুন, সংক্রমণ চিকিৎসা করুন এবং টিকা নিশ্চিত করুন।",

                            'mummified_fetus' => "English: Use hormonal therapy and veterinary intervention for fetus expulsion.\nবাংলা: হরমোন থেরাপি ব্যবহার করুন এবং ভেটেরিনারির মাধ্যমে ভ্রূণ বের করার ব্যবস্থা করুন।",

                            'dystocia' => "English: Immediate veterinary help, assist delivery, or perform C-section if needed.\nবাংলা: দ্রুত ভেটেরিনারি সহায়তা নিন, প্রসবে সাহায্য করুন বা প্রয়োজনে সিজারিয়ান করুন।",

                            'pregnancy_toxemia' => "English: Provide energy supplements, glucose therapy, and improve feeding management.\nবাংলা: শক্তি সাপ্লিমেন্ট দিন, গ্লুকোজ থেরাপি করুন এবং খাদ্য ব্যবস্থাপনা উন্নত করুন।",

                            'uterine_prolapse' => "English: Immediate veterinary correction, reposition uterus, and use antibiotics.\nবাংলা: দ্রুত ভেটেরিনারি সহায়তা নিন, জরায়ু পুনঃস্থাপন করুন এবং অ্যান্টিবায়োটিক ব্যবহার করুন।",

                            'vaginal_prolapse' => "English: Reduce swelling, reposition tissue, and prevent recurrence with sutures.\nবাংলা: ফোলা কমান, টিস্যু ঠিক করুন এবং সেলাই দিয়ে পুনরাবৃত্তি রোধ করুন।",



                            // Default
                            default => "English: Consult a veterinarian for proper diagnosis.\nবাংলা: সঠিক চিকিৎসার জন্য ভেটেরিনারি পরামর্শ নিন।"
                        },
                    ]
                );
            }
        }
    }
}
