-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Sep 21, 2026 at 04:57 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hospital_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `doctor_name` varchar(255) NOT NULL,
  `appointment_date` date NOT NULL,
  `appointment_time` time NOT NULL,
  `status` varchar(20) DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `patient_name` varchar(255) DEFAULT NULL,
  `patient_email` varchar(255) DEFAULT NULL,
  `patient_phone` varchar(15) DEFAULT NULL,
  `sms_sent` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `patient_id`, `doctor_id`, `doctor_name`, `appointment_date`, `appointment_time`, `status`, `created_at`, `patient_name`, `patient_email`, `patient_phone`, `sms_sent`) VALUES
(194, 57, 145, 'test123', '2026-08-05', '14:03:00', 'Approved', '2026-07-23 16:01:12', 'testpatien1', 'testpatien1@gmail.com', '00000000000000', 0),
(195, 58, 148, 'Nuwan Perera', '2026-07-26', '08:00:00', 'pending', '2026-07-25 15:56:50', 'Gamini', 'gamini@gmail.com', '0718030119', 0),
(196, 58, 148, 'Nuwan Perera', '2026-07-26', '08:00:00', 'pending', '2026-08-10 14:42:38', 'Gamini', 'gamini@gmail.com', '0718030119', 0),
(197, 59, 148, 'Nuwan Perera', '2026-08-09', '10:30:00', 'pending', '2026-08-10 14:42:58', 'Test Patient2', 'patient2@gmail.com', '078800000000000', 0),
(198, 59, 150, 'Kavindu Akalanka', '2026-07-31', '10:00:00', 'Completed', '2026-08-10 14:43:48', 'Test Patient2', 'patient2@gmail.com', '078800000000000', 0),
(200, 61, 153, 'Testdoc', '2026-08-19', '20:36:00', 'Completed', '2026-08-19 15:07:14', 'test patient4', 'testpatient4@gmail.com', '0718030117', 0),
(201, 60, 150, 'Kavindu Akalanka', '2026-07-27', '17:00:00', 'Approved', '2026-09-17 15:37:02', 'patient3', 'patient3@gmail.com', '0000000000071', 0);

-- --------------------------------------------------------

--
-- Table structure for table `beds`
--

CREATE TABLE `beds` (
  `id` int(11) NOT NULL,
  `ward_name` varchar(100) DEFAULT NULL,
  `bed_number` varchar(20) DEFAULT NULL,
  `status` enum('available','occupied','maintenance') DEFAULT 'available',
  `patient_id` int(11) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `care_schedules`
--

CREATE TABLE `care_schedules` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) DEFAULT NULL,
  `task` varchar(255) DEFAULT NULL,
  `scheduled_time` datetime DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `care_schedules`
--

INSERT INTO `care_schedules` (`id`, `patient_id`, `task`, `scheduled_time`, `status`) VALUES
(1, NULL, NULL, NULL, 'Pending'),
(2, NULL, NULL, NULL, 'Pending'),
(3, NULL, NULL, NULL, 'Pending'),
(4, NULL, NULL, NULL, 'Pending'),
(5, NULL, NULL, NULL, 'Pending'),
(6, NULL, NULL, NULL, 'Pending'),
(7, NULL, NULL, NULL, 'Pending'),
(8, NULL, NULL, NULL, 'Pending');

-- --------------------------------------------------------

--
-- Table structure for table `cms_content`
--

CREATE TABLE `cms_content` (
  `id` int(11) NOT NULL,
  `home_title` varchar(255) NOT NULL,
  `home_subtitle` varchar(255) NOT NULL,
  `about_who_we_are` text NOT NULL,
  `about_mission` text NOT NULL,
  `about_vision` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cms_content`
--

INSERT INTO `cms_content` (`id`, `home_title`, `home_subtitle`, `about_who_we_are`, `about_mission`, `about_vision`) VALUES
(1, 'Prime Care Hospital', 'Caring for Life, Every Moment', 'Our Hospital Management System is designed to simplify healthcare ', 'To provide high-quality healthcare solutions with modern technology', 'To become a leading digital healthcare platform that enhances patient experience...');

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `name`, `email`, `phone`, `message`, `created_at`) VALUES
(1, 'dfd', 'thenushiwattegama486@gmail.com', '54', 'vcv', '2026-07-23 14:54:20'),
(2, 'dfd', 'thenushiwattegama486@gmail.com', '5076454154157', 'hi', '2026-07-23 15:02:15'),
(3, 'Thenushi Wattegama', 'thenushiwattegama486@gmail.com', '00000000000000000', 'hi', '2026-08-18 16:07:53'),
(4, 'Thenushi Wattegama', 'thenushiwattegama486@gmail.com', '0718030119', 'test', '2026-08-19 15:17:53');

-- --------------------------------------------------------

--
-- Table structure for table `doctor_register`
--

CREATE TABLE `doctor_register` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `education` varchar(255) DEFAULT NULL,
  `experience` varchar(255) DEFAULT NULL,
  `cv` varchar(255) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'pending',
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `full_name` varchar(255) NOT NULL,
  `mobile_number` varchar(20) NOT NULL,
  `address` text NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `specialty` varchar(255) DEFAULT NULL,
  `specialization` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctor_register`
--

INSERT INTO `doctor_register` (`id`, `user_id`, `education`, `experience`, `cv`, `status`, `email`, `password`, `full_name`, `mobile_number`, `address`, `image`, `specialty`, `specialization`) VALUES
(147, 2147483647, 'Dolor voluptatem ani', '4', 'cv-1784821845871-300572705.pdf', 'approved', 'luwisa@mailinator.com', '$2b$10$04QElnPrjpY0hLHsHQjO2uu3yHxxVTtmzLezyMJlFCc4LEy38SRV6', 'Hamilton Valencia', '+1 (828) 688-7969', 'Exercitationem in do', 'image-1784821845859-190893712.jpg', NULL, NULL),
(148, 2147483647, 'Internal Medicine, MBBS (University of Colombo), MD (Internal Medicine)', '12', 'cv-1784994766505-257456551.PDF', 'approved', 'nimal.perera@example.lk', '$2b$10$g4yLnVpvZGXcrZqbiJebEezpKaqspEpZVa98EYy7NAI/xNnfUWlaO', 'Nuwan Perera', '071 234 5678', 'Colombo National Hospital, Regent Street, Colombo 10, Sri Lanka', 'image-1784994766407-487879407.jpg', NULL, NULL),
(150, 2147483647, 'Pediatrics', '10', 'cv-1785165576200-900117397.PDF', 'approved', 'kavindu@gmail.com', '$2b$10$0JLxQEu/ZPKZQcQ0QsofmekLqLjH4hOi01BvFQpU2v7Qpc/sAe3Bq', 'Kavindu Akalanka', '071 345 6789', 'Nawaloka Hospital, Colombo 03', 'image-1785165576109-282347944.jpg', NULL, NULL),
(153, 2147483647, 'Test', '5', 'cv-1787151899975-632236706.pdf', 'approved', 'testdoc@gmail.com', '$2b$10$1G7u0TVAn111BSHUKfo0UuuHfDHupLvXRVO1TMve0M875yDJ3ST/G', 'Testdoc', '0714476843', 'Test hospital', 'image-1787151899927-349007361.jpg', NULL, NULL),
(154, 201, 'MBBS, MD - Internal Medicine', '8 years', 'dr_saman_perera_cv.pdf', 'approved', 'saman.perera@primecare.com', '123456', 'Dr. Saman Perera', '0712345678', 'Colombo, Sri Lanka', 'doctor1.jpg', NULL, NULL),
(155, 202, 'MBBS, MD - Cardiology', '12 years', 'dr_nadeesha_fonseka_cv.pdf', 'approved', 'nadeesha.fonseka@primecare.com', '123456', 'Dr. Nadeesha Fonseka', '0723456789', 'Kandy, Sri Lanka', 'doctor2.jpg', NULL, NULL),
(156, 203, 'MBBS, MD - Pediatrics', '7 years', 'dr_kavindu_silva_cv.pdf', 'approved', 'kavindu.silva@primecare.com', '123456', 'Dr. Kavindu Silva', '0734567890', 'Gampaha, Sri Lanka', 'doctor3.jpg', NULL, NULL),
(157, 204, 'MBBS, MD - General Surgery', '10 years', 'dr_tharushi_jayawardena_cv.pdf', 'approved', 'tharushi.jayawardena@primecare.com', '123456', 'Dr. Tharushi Jayawardena', '0745678901', 'Negombo, Sri Lanka', 'doctor4.jpg', NULL, NULL),
(158, 205, 'MBBS, MD - Dermatology', '6 years', 'dr_dinuka_fernando_cv.pdf', 'approved', 'dinuka.fernando@primecare.com', '123456', 'Dr. Dinuka Fernando', '0756789012', 'Wattala, Sri Lanka', 'doctor5.jpg', NULL, NULL),
(159, 206, 'MBBS, MD - Neurology', '11 years', 'dr_shenali_peris_cv.pdf', 'approved', 'shenali.peris@primecare.com', '123456', 'Dr. Shenali Peris', '0767890123', 'Nugegoda, Sri Lanka', 'doctor6.jpg', NULL, NULL),
(160, 207, 'MBBS, MD - Psychiatry', '9 years', 'dr_malith_wijesinghe_cv.pdf', 'approved', 'malith.wijesinghe@primecare.com', '123456', 'Dr. Malith Wijesinghe', '0778901234', 'Rajagiriya, Sri Lanka', 'doctor7.jpg', NULL, NULL),
(161, 208, 'MBBS, MD - Obstetrics and Gynecology', '13 years', 'dr_amaya_ranasinghe_cv.pdf', 'approved', 'amaya.ranasinghe@primecare.com', '123456', 'Dr. Amaya Ranasinghe', '0789012345', 'Kurunegala, Sri Lanka', 'doctor8.jpg', NULL, NULL),
(162, 209, 'MBBS, MD - Orthopedics', '8 years', 'dr_chamod_karunaratne_cv.pdf', 'approved', 'chamod.karunaratne@primecare.com', '123456', 'Dr. Chamod Karunaratne', '0790123456', 'Kalutara, Sri Lanka', 'doctor9.jpg', NULL, NULL),
(163, 210, 'MBBS, MD - ENT', '5 years', 'dr_piumi_de_silva_cv.pdf', 'approved', 'piumi.desilva@primecare.com', '123456', 'Dr. Piumi De Silva', '0701234567', 'Panadura, Sri Lanka', 'doctor10.jpg', NULL, NULL),
(164, 0, 'test', '5', 'cv-1789661557417-393045606.pdf', 'approved', 'testdoctor@gmail.com', '$2b$10$.hKSE32CQYyvLKuJ70p1n.e3tOyF0Fr.96KSsLAOz7YvhP9D2.0bi', 'Test Doctor', '0717777777', 'test', 'image-1789661557415-808959209.jpg', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `doctor_slots`
--

CREATE TABLE `doctor_slots` (
  `id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `slot_date` date NOT NULL,
  `slot_time` time NOT NULL,
  `is_booked` tinyint(4) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctor_slots`
--

INSERT INTO `doctor_slots` (`id`, `doctor_id`, `slot_date`, `slot_time`, `is_booked`, `created_at`) VALUES
(26, 144, '2026-07-31', '11:00:00', 0, '2026-07-19 14:25:49'),
(27, 145, '2026-08-06', '14:03:00', 0, '2026-07-23 15:33:10'),
(28, 148, '2026-07-27', '08:00:00', 0, '2026-07-25 15:54:45'),
(29, 148, '2026-07-29', '17:00:00', 0, '2026-07-25 15:55:02'),
(30, 148, '2026-08-10', '10:30:00', 0, '2026-07-25 15:55:16'),
(31, 149, '2026-07-26', '22:30:00', 0, '2026-07-25 16:05:43'),
(32, 150, '2026-07-28', '17:00:00', 0, '2026-07-27 15:20:44'),
(33, 150, '2026-07-30', '18:30:00', 0, '2026-07-27 15:21:23'),
(34, 150, '2026-08-01', '10:00:00', 0, '2026-07-27 15:21:41'),
(35, 151, '2026-08-11', '13:07:00', 0, '2026-08-10 15:37:20'),
(36, 151, '2026-08-25', '13:08:00', 0, '2026-08-10 15:38:19'),
(37, 152, '2026-08-19', '13:26:00', 0, '2026-08-17 14:56:52'),
(38, 153, '2026-08-20', '20:36:00', 0, '2026-08-19 15:06:45');

-- --------------------------------------------------------

--
-- Table structure for table `emergency_admissions`
--

CREATE TABLE `emergency_admissions` (
  `id` int(11) NOT NULL,
  `patient_name` varchar(100) DEFAULT NULL,
  `severity` enum('low','medium','high','critical') DEFAULT NULL,
  `assigned_bed_id` int(11) DEFAULT NULL,
  `status` enum('waiting','admitted','transferred','discharged') DEFAULT 'waiting',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `emergency_admissions`
--

INSERT INTO `emergency_admissions` (`id`, `patient_name`, `severity`, `assigned_bed_id`, `status`, `created_at`) VALUES
(1, 'ere', 'medium', NULL, 'waiting', '2026-09-18 16:13:26'),
(2, 'ere', 'medium', NULL, 'waiting', '2026-09-18 16:13:28');

-- --------------------------------------------------------

--
-- Table structure for table `laboratory_requests`
--

CREATE TABLE `laboratory_requests` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `patient_name` varchar(150) NOT NULL,
  `test_name` varchar(200) NOT NULL,
  `doctor_name` varchar(150) DEFAULT NULL,
  `status` enum('Pending','Completed') DEFAULT 'Pending',
  `request_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `result` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `laboratory_requests`
--

INSERT INTO `laboratory_requests` (`id`, `patient_id`, `patient_name`, `test_name`, `doctor_name`, `status`, `request_date`, `result`) VALUES
(94, 52, 'thenushi thimanya wattegama', 'Full Blood Count (FBC)', 'Akalanka', 'Pending', '2026-07-19 08:56:52', NULL),
(95, 52, 'thenushi thimanya wattegama', 'Full Blood Count (FBC)', 'Akalanka', 'Completed', '2026-07-19 08:57:37', 'test'),
(96, 59, 'Test Patient2', 'Full Blood Count (FBC)', 'Kavindu Akalanka', 'Pending', '2026-08-10 10:10:37', NULL),
(97, 59, 'Test Patient2', 'Full Blood Count (FBC)', 'Kavindu Akalanka', 'Completed', '2026-08-10 10:11:07', 'good'),
(98, 60, 'patient3', 'Full Blood Count (FBC)', 'Katell Cooley', 'Pending', '2026-08-17 09:39:47', NULL),
(99, 60, 'patient3', 'Full Blood Count (FBC)', 'Katell Cooley', 'Completed', '2026-08-17 09:40:28', 'good'),
(100, 61, 'test patient4', 'Full Blood Count (FBC)', 'Testdoc', 'Pending', '2026-08-19 09:42:05', NULL),
(101, 61, 'test patient4', 'Full Blood Count (FBC)', 'Testdoc', 'Completed', '2026-08-19 09:42:41', 'done'),
(102, 60, 'patient3', 'Full Blood Count (FBC)', 'Kavindu Akalanka', 'Pending', '2026-09-17 10:37:40', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `laboratory_results`
--

CREATE TABLE `laboratory_results` (
  `id` int(11) NOT NULL,
  `request_id` int(11) NOT NULL,
  `result_text` text DEFAULT NULL,
  `result_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `lab_requests`
--

CREATE TABLE `lab_requests` (
  `id` int(11) NOT NULL,
  `patient_id` varchar(50) NOT NULL,
  `patient_name` varchar(100) NOT NULL,
  `doctor_name` varchar(100) NOT NULL,
  `test_name` varchar(100) NOT NULL,
  `status` varchar(50) DEFAULT 'Pending',
  `result` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `lab_requests`
--

INSERT INTO `lab_requests` (`id`, `patient_id`, `patient_name`, `doctor_name`, `test_name`, `status`, `result`, `created_at`) VALUES
(1, '34', 'ss', 'ewwwwwwwwwwww', 'Fasting Blood Sugar (FBS)', 'Pending', NULL, '2026-07-15 16:43:57'),
(2, '34', 'ss', 'ewwwwwwwwwwww', 'Full Blood Count (FBC)', 'Pending', NULL, '2026-07-15 16:44:11'),
(3, '37', 'ss', 'ewwwwwwwwwwww', 'Fasting Blood Sugar (FBS)', 'Pending', NULL, '2026-07-15 16:44:33'),
(4, '37', 'ss', 'ewwwwwwwwwwww', 'Fasting Blood Sugar (FBS)', 'Pending', NULL, '2026-07-15 16:44:34'),
(5, '46', 'nbm', 'ewwwwwwwwwwww', 'Liver Function Test (LFT)', 'Pending', NULL, '2026-07-15 16:45:52');

-- --------------------------------------------------------

--
-- Table structure for table `medicines`
--

CREATE TABLE `medicines` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `expiry_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `description` text DEFAULT NULL,
  `image_url` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `medicines`
--

INSERT INTO `medicines` (`id`, `name`, `category`, `quantity`, `price`, `expiry_date`, `created_at`, `description`, `image_url`) VALUES
(44, 'Paracetamol 500mg Tablets', 'Pain Relief', 15, 180.00, '2028-12-31', '2026-07-25 15:12:18', 'Paracetamol is one of the most commonly used pain-relieving and fever-reducing medicines. It is effective for headaches, toothaches, muscle pain, joint pain, menstrual pain, mild arthritis, and fever caused by viral or bacterial infections. It should be taken according to the recommended dosage to avoid liver damage.', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500'),
(45, 'Amoxicillin 500mg Capsules', 'Antibiotic', 68, 850.00, '2028-09-30', '2026-07-25 15:24:51', 'Amoxicillin is a broad-spectrum antibiotic used to treat bacterial infections including respiratory tract infections, ear infections, urinary tract infections, dental infections, and skin infections. It should only be taken with a doctor\'s prescription and the full course must be completed.', 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=500'),
(46, 'Omeprazole 20mg Capsules', 'Gastrointestinal', 40, 520.00, '2028-01-31', '2026-07-25 15:25:48', 'Omeprazole reduces stomach acid production and is prescribed for gastric ulcers, acid reflux (GERD), heartburn, and stomach irritation caused by NSAID medicines. It is usually taken before meals for maximum effectiveness.', 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=500'),
(47, 'Cetirizine 10mg Tablets', 'Allergy', 80, 260.00, '2028-10-15', '2026-07-25 15:26:47', 'Cetirizine is an antihistamine used for allergies such as sneezing, runny nose, itchy eyes, skin rashes, and hives. It provides long-lasting relief with minimal drowsiness in most patients.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Cetirizine10.JPG/960px-Cetirizine10.JPG?_=20100702165525'),
(49, 'Metformin 500mg Tablets', 'Diabetes', 80, 620.00, '2028-04-30', '2026-07-25 15:28:29', 'Metformin is a first-line medicine for Type 2 Diabetes. It helps reduce blood glucose levels by improving insulin sensitivity and decreasing glucose production in the liver. It should be taken with meals to reduce stomach upset.', 'https://spmc.gov.lk/?w=630&h=630&src=resources/122/p.jpg'),
(50, 'Losartan 50mg Tablets', 'Hypertension', 119, 950.00, '2029-02-28', '2026-07-25 15:31:28', 'Losartan is an angiotensin receptor blocker (ARB) used to treat high blood pressure and protect kidney function in diabetic patients. Regular monitoring of blood pressure is recommended while taking this medication', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500'),
(51, 'Atorvastatin 20mg Tablets', 'Cholesterol', 11, 1250.00, '2028-11-30', '2026-07-25 15:34:11', 'Atorvastatin lowers bad cholesterol (LDL) and triglycerides while increasing good cholesterol (HDL). It helps reduce the risk of heart attack, stroke, and cardiovascular disease.', 'https://spmc.gov.lk/?w=630&h=630&src=resources/199/p.jpg'),
(52, 'Salbutamol Inhaler 100mcg', 'Respiratory', 33, 1450.00, '2026-07-22', '2026-07-25 15:34:49', 'Salbutamol is a fast-acting bronchodilator that provides quick relief from asthma attacks, wheezing, and breathing difficulties caused by chronic respiratory diseases.', 'http://localhost:3000/images/medicines/salbutamol-inhaler.png');

-- --------------------------------------------------------

--
-- Table structure for table `medicine_orders`
--

CREATE TABLE `medicine_orders` (
  `id` int(11) NOT NULL,
  `medicine_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `total` decimal(10,2) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `medicine_orders`
--

INSERT INTO `medicine_orders` (`id`, `medicine_id`, `quantity`, `total`, `created_at`) VALUES
(1, 10, 1, 2500.00, '2026-06-05 17:12:40'),
(2, 2, 1, 25200.00, '2026-06-05 17:13:00'),
(3, 2, 2, 50400.00, '2026-06-06 14:50:47'),
(4, 11, 1, 2500.00, '2026-06-06 14:52:13'),
(5, 11, 3, 7500.00, '2026-06-06 14:53:39'),
(6, 11, 10, 25000.00, '2026-06-06 14:54:25'),
(7, 12, 4, 12928.00, '2026-06-06 15:04:44'),
(8, 12, 2, 6464.00, '2026-06-06 15:13:36'),
(9, 12, 3, 9696.00, '2026-06-06 15:26:30'),
(10, 12, 3, 9696.00, '2026-06-06 15:27:37'),
(11, 11, 1, 2500.00, '2026-06-06 15:28:39'),
(12, 12, 3, 9696.00, '2026-06-06 15:32:38'),
(13, 11, 12, 30000.00, '2026-06-06 15:32:48'),
(14, 11, 3, 7500.00, '2026-06-06 15:36:12'),
(15, 11, 2, 5000.00, '2026-06-06 15:37:40'),
(16, 13, 3, 1020000.00, '2026-06-06 15:39:45'),
(17, 13, 1, 340000.00, '2026-06-06 15:40:39'),
(18, 13, 3, 1020000.00, '2026-06-06 16:12:41'),
(19, 13, 4, 1360000.00, '2026-06-06 16:23:22'),
(20, 13, 3, 1020000.00, '2026-06-06 16:23:53');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) DEFAULT NULL,
  `doctor_id` int(11) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`id`, `patient_id`, `doctor_id`, `message`, `created_at`) VALUES
(1, 30, 111, 'tttttttttttt', '2026-05-09 18:32:51'),
(2, 30, 111, 'cccccccc', '2026-05-09 18:33:34'),
(3, 30, 111, 'ddddddddddddddddd', '2026-05-09 18:34:35'),
(4, 30, 112, 'bbbbbbbbbbbbbbbb', '2026-05-09 18:34:56'),
(5, 30, 112, 'bnbn', '2026-05-09 18:37:28'),
(6, 31, 113, 'hello', '2026-05-09 18:54:35'),
(7, 33, 104, 'hi', '2026-06-04 15:48:27');

-- --------------------------------------------------------

--
-- Table structure for table `nurses`
--

CREATE TABLE `nurses` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `ward` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `patients`
--

CREATE TABLE `patients` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `ward_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `patients`
--

INSERT INTO `patients` (`id`, `name`, `email`, `password`, `phone`, `address`, `ward_id`) VALUES
(57, 'testpatien1', 'testpatien1@gmail.com', '123', '00000000000000', '92/14/02B,02nd lane aluthgama watha', NULL),
(58, 'Gamini', 'gamini@gmail.com', '123', '0718030119', '92/14/02B,02nd lane aluthgama watha', NULL),
(59, 'Test Patient2', 'patient2@gmail.com', '123', '078800000000000', '92/14/02B,02nd lane aluthgama watha', 62),
(60, 'patient3', 'patient3@gmail.com', '123', '0000000000071', '92/14/02B,02nd lane aluthgama watha mmm', 63),
(61, 'test patient4', 'testpatient4@gmail.com', '123@', '0718030117', '92/14/02B,02nd lane aluthgama watha', 64);

-- --------------------------------------------------------

--
-- Table structure for table `patient_vitals`
--

CREATE TABLE `patient_vitals` (
  `id` int(11) NOT NULL,
  `patient_name` varchar(100) NOT NULL,
  `blood_pressure` varchar(20) DEFAULT NULL,
  `heart_rate` int(11) DEFAULT NULL,
  `temperature` decimal(4,1) DEFAULT NULL,
  `recorded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `patient_vitals`
--

INSERT INTO `patient_vitals` (`id`, `patient_name`, `blood_pressure`, `heart_rate`, `temperature`, `recorded_at`) VALUES
(1, 'Tharuka', '', NULL, 0.0, '2026-07-17 16:08:33'),
(2, 'Tharuka', '', NULL, 0.0, '2026-07-17 16:12:14'),
(3, 'Tharuka', '', NULL, 0.0, '2026-07-17 16:14:30'),
(4, 'nbm', '3', NULL, 0.0, '2026-07-17 16:14:40'),
(5, 'testthima', '2', NULL, 0.0, '2026-07-17 16:20:07'),
(6, 'testthima', '2', NULL, 20.0, '2026-07-17 16:22:40'),
(7, 'testthima', '2', 2, 1.0, '2026-07-17 16:25:15'),
(8, 'Tharuka', '', 2, 0.0, '2026-07-17 16:27:22'),
(9, 'gg', '3', 2, 2.0, '2026-07-17 16:30:17'),
(10, 'shehan', '1', 0, 0.0, '2026-07-17 16:31:22'),
(11, 'testthima', '1', 3, 0.0, '2026-07-18 12:57:02'),
(12, 'testthima', '1', 3, 0.0, '2026-07-18 12:57:03');

-- --------------------------------------------------------

--
-- Table structure for table `pharmacy_cart`
--

CREATE TABLE `pharmacy_cart` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) DEFAULT NULL,
  `medicine_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pharmacy_orders`
--

CREATE TABLE `pharmacy_orders` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `delivery_method` varchar(20) DEFAULT 'pickup',
  `status` varchar(50) DEFAULT 'Processing Order'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pharmacy_orders`
--

INSERT INTO `pharmacy_orders` (`id`, `patient_id`, `total`, `created_at`, `delivery_method`, `status`) VALUES
(81, 58, 2050.00, '2026-07-25 16:00:08', 'delivery', 'Completed'),
(82, 59, 3250.00, '2026-08-10 15:21:51', 'delivery', 'Completed'),
(83, 60, 3250.00, '2026-08-17 14:59:25', 'delivery', 'Completed'),
(84, 61, 3250.00, '2026-08-19 15:09:27', 'delivery', 'Completed'),
(85, 60, 1450.00, '2026-09-17 15:58:00', 'pickup', 'Processing Order'),
(86, 60, 950.00, '2026-09-17 15:58:53', 'pickup', 'Processing Order'),
(87, 60, 1600.00, '2026-09-17 15:59:09', 'delivery', 'Processing Order');

-- --------------------------------------------------------

--
-- Table structure for table `pharmacy_order_items`
--

CREATE TABLE `pharmacy_order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `medicine_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pharmacy_order_items`
--

INSERT INTO `pharmacy_order_items` (`id`, `order_id`, `medicine_id`, `quantity`, `price`) VALUES
(12, 20, 11, 2, 2500.00),
(13, 21, 25, 2, 200.00),
(14, 22, 25, 2, 200.00),
(15, 23, 11, 2, 2500.00),
(16, 24, 11, 2, 2500.00),
(17, 25, 25, 2, 200.00),
(18, 26, 23, 2, 1000.00),
(19, 27, 11, 2, 2500.00),
(20, 28, 11, 2, 2500.00),
(21, 29, 19, 2, 2000.00),
(22, 30, 28, 5, 5000.00),
(23, 31, 26, 2, 454.00),
(24, 32, 27, 2, 2000.00),
(25, 33, 25, 2, 200.00),
(26, 34, 21, 2, 2000.00),
(27, 35, 11, 2, 2500.00),
(28, 36, 11, 2, 2500.00),
(29, 37, 11, 2, 2500.00),
(30, 38, 18, 2, 3232.00),
(31, 39, 19, 2, 2000.00),
(32, 40, 12, 2, 3232.00),
(33, 41, 23, 2, 1000.00),
(34, 42, 26, 2, 454.00),
(35, 43, 23, 2, 1000.00),
(36, 44, 15, 2, 343.00),
(37, 45, 27, 2, 2000.00),
(38, 46, 26, 2, 454.00),
(39, 47, 15, 2, 343.00),
(40, 48, 19, 2, 2000.00),
(41, 49, 11, 2, 2500.00),
(42, 50, 28, 2, 5000.00),
(43, 51, 28, 2, 5000.00),
(44, 52, 28, 1, 5000.00),
(45, 53, 27, 1, 2000.00),
(46, 54, 26, 2, 454.00),
(47, 55, 28, 2, 5000.00),
(48, 56, 26, 2, 454.00),
(49, 57, 26, 2, 454.00),
(50, 58, 26, 1, 454.00),
(51, 59, 26, 1, 454.00),
(52, 60, 26, 1, 454.00),
(53, 61, 26, 2, 454.00),
(54, 62, 26, 2, 454.00),
(55, 63, 29, 2, 1000.00),
(56, 64, 12, 2, 3232.00),
(57, 65, 29, 2, 1000.00),
(58, 66, 24, 2, 232.00),
(59, 67, 29, 1, 1000.00),
(60, 68, 26, 2, 454.00),
(61, 69, 11, 2, 2500.00),
(62, 70, 31, 2, 1000.00),
(63, 71, 33, 2, 2500.00),
(64, 72, 33, 2, 2500.00),
(65, 73, 31, 2, 1000.00),
(66, 74, 25, 2, 200.00),
(67, 75, 32, 2, 500.00),
(68, 76, 33, 2, 2500.00),
(69, 77, 33, 2, 2500.00),
(70, 78, 34, 2, 1000.00),
(71, 79, 34, 2, 1000.00),
(72, 80, 43, 1, 12.00),
(73, 81, 45, 2, 850.00),
(74, 82, 52, 2, 1450.00),
(75, 83, 52, 2, 1450.00),
(76, 84, 52, 2, 1450.00),
(77, 85, 52, 1, 1450.00),
(78, 86, 50, 1, 950.00),
(79, 87, 51, 1, 1250.00);

-- --------------------------------------------------------

--
-- Table structure for table `prescriptions`
--

CREATE TABLE `prescriptions` (
  `id` int(11) NOT NULL,
  `patient_name` varchar(255) DEFAULT NULL,
  `doctor_name` varchar(255) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prescription_items`
--

CREATE TABLE `prescription_items` (
  `id` int(11) NOT NULL,
  `prescription_id` int(11) DEFAULT NULL,
  `medicine_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `reports`
--

CREATE TABLE `reports` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `doctor_name` varchar(255) DEFAULT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `doctor_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `reports`
--

INSERT INTO `reports` (`id`, `patient_id`, `doctor_name`, `file_name`, `created_at`, `doctor_id`) VALUES
(89, 58, 'Nuwan Perera', 'report-1784995026611-153445656.pdf', '2026-07-25 15:57:06', 148),
(90, 59, 'Nuwan Perera', 'report-1786375265620-423299570.pdf', '2026-08-10 15:21:05', 148),
(92, 61, 'Testdoc', 'report-1787152138199-128959926.pdf', '2026-08-19 15:08:58', 153),
(93, 60, 'Kavindu Akalanka', 'report-1789659859526-355755445.pdf', '2026-09-17 15:44:19', 150);

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('nurse','pharmacy','receptionist','lab_assistant','other') DEFAULT 'other',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`id`, `full_name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'aa', 'a@gmail.com', '$2b$10$g1dHiy2lo9gQv6IPncT/MevKYWhhMVXuH133Qm3OG/NK.zrw6Wmua', 'nurse', '2026-07-19 05:45:26'),
(2, 'nurse', 'n@gmail.com', '$2b$10$1PFUew1S1lgYbx4aFI/sgeZuK3Gc29mtM/bOS/HTjUML7nLfLgye2', 'nurse', '2026-07-19 05:46:11'),
(3, 'thenushi', 't@gmail.com', '$2b$10$emZu9VyG8xb8i6W2LmxT6uPKieCdVEoQmIp46zrrRww2eBG/NiSL.', 'nurse', '2026-07-19 06:12:25'),
(4, 'l', 'l@gmail.com', '$2b$10$jcLTeo.KZeUmvJCpW8b2QuuUHiWPa/HhicPYyNwGHXul3qwzong0u', 'lab_assistant', '2026-07-19 06:13:16'),
(5, 'gamini', 'g@gmail.com', '$2b$10$yR.qMONcjN99fJpDE4HXgOhkdBydz.WKqzznnYY8TO2MGb35TkW5q', 'pharmacy', '2026-07-19 08:33:48'),
(6, 'kavindu', 'thenu@gmail.com', '$2b$10$apMufb.clYKpG7zR3QO9tOKCx/xFD5RL5DF1MSS.d.dMDsXs8KM8a', 'pharmacy', '2026-07-19 14:33:11'),
(7, 'Thusharu Prasaanthika', 'pharmacy@gmail.com', '$2b$10$FOL525SZqV8az5e7EMKgxediq3qzdSbx58V2zO0xfVUroMakQbtkK', 'pharmacy', '2026-08-10 15:51:30'),
(8, 'Test Staff', 'teststaff@gmail.com', '$2b$10$.zfIiCi7iD9QQ8VJKnBjB..f05J9eRUTQtMEO5/OChE9Gtpj3u8c2', 'lab_assistant', '2026-08-19 15:16:47');

-- --------------------------------------------------------

--
-- Table structure for table `treatment_schedules`
--

CREATE TABLE `treatment_schedules` (
  `id` int(11) NOT NULL,
  `patient_name` varchar(100) NOT NULL,
  `treatment` varchar(250) NOT NULL,
  `schedule_time` datetime NOT NULL,
  `status` enum('Pending','Completed') DEFAULT 'Pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `treatment_schedules`
--

INSERT INTO `treatment_schedules` (`id`, `patient_name`, `treatment`, `schedule_time`, `status`) VALUES
(1, 'mm', 'mm', '2026-07-15 17:52:00', 'Pending'),
(2, 'Thenushi', 'vv', '2026-07-24 19:53:00', 'Pending'),
(3, 'v', 'nn', '2026-07-31 20:02:00', 'Pending'),
(4, 'Thenushi', 'tttt', '2026-07-31 20:20:00', 'Pending'),
(5, 'thenushi thimanya wattegama', 'test', '2026-07-22 00:00:00', 'Pending'),
(6, 'w', 'test', '2026-07-17 20:35:00', 'Pending'),
(7, 'Gamini', 'cdsd', '2026-07-31 15:48:00', 'Pending'),
(8, 'Gamini', 'tyt', '2026-07-30 15:50:00', 'Pending'),
(9, 'Gamini', 'hgh', '2026-07-22 15:53:00', 'Pending'),
(10, 'Test Patient2', 'test', '2026-08-12 21:15:00', 'Pending'),
(11, 'patient3', 'test', '2026-08-27 20:45:00', 'Pending'),
(12, 'test patient4', 'test', '2026-08-20 21:45:00', 'Pending');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(21, 'Test User', 'test@gmail.com', NULL, NULL),
(22, 'Admin', 'admin@gmail.com', '1234', 'admin'),
(23, 'Nimal', 'nurse@gmail.com', '1234', 'nurse'),
(24, 'Kamal', 'lab@gmail.com', '1234', 'lab_assistant');

-- --------------------------------------------------------

--
-- Table structure for table `vitals`
--

CREATE TABLE `vitals` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) DEFAULT NULL,
  `temperature` decimal(4,1) DEFAULT NULL,
  `blood_pressure` varchar(20) DEFAULT NULL,
  `pulse` int(11) DEFAULT NULL,
  `oxygen_level` int(11) DEFAULT NULL,
  `recorded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `vitals`
--

INSERT INTO `vitals` (`id`, `patient_id`, `temperature`, `blood_pressure`, `pulse`, `oxygen_level`, `recorded_at`) VALUES
(7, 43, 30.0, '100', 20, 98, '2026-07-16 14:59:22'),
(8, 43, 232.0, '120', 323, 98, '2026-07-16 14:59:35'),
(9, 48, 0.0, '120', 0, 98, '2026-07-16 15:26:19'),
(10, 34, 3.0, '1', 2, 98, '2026-07-16 15:38:53'),
(11, 40, 0.0, '42', 0, 98, '2026-07-16 15:50:00'),
(12, 51, 30.0, '', 10, 98, '2026-07-16 16:32:00'),
(13, 46, 0.0, '10', 10, 98, '2026-07-17 15:29:46'),
(14, 53, 0.0, '1', 2, 98, '2026-07-18 14:04:54'),
(15, 53, 0.0, '1', 2, 98, '2026-07-18 14:05:44'),
(16, 36, 0.0, '', 2, 98, '2026-07-18 14:07:30'),
(17, 47, 0.0, '2', 0, 98, '2026-07-18 14:48:40'),
(18, 52, 0.0, '120', 0, 98, '2026-07-19 14:28:52'),
(19, 59, 0.0, '120', 0, 98, '2026-08-10 15:43:22'),
(20, 60, 0.0, '120', 0, 98, '2026-08-17 15:13:32'),
(21, 61, 0.0, '12', 20, 98, '2026-08-19 15:14:05');

-- --------------------------------------------------------

--
-- Table structure for table `vitals_requests`
--

CREATE TABLE `vitals_requests` (
  `id` int(11) NOT NULL,
  `patient_id` varchar(50) NOT NULL,
  `patient_name` varchar(100) NOT NULL,
  `doctor_name` varchar(100) NOT NULL,
  `req_blood_pressure` tinyint(1) DEFAULT 0,
  `req_heart_rate` tinyint(1) DEFAULT 0,
  `req_temperature` tinyint(1) DEFAULT 0,
  `status` varchar(20) DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `vitals_requests`
--

INSERT INTO `vitals_requests` (`id`, `patient_id`, `patient_name`, `doctor_name`, `req_blood_pressure`, `req_heart_rate`, `req_temperature`, `status`, `created_at`) VALUES
(18, '47', 'abc', 'Kavindu Akalankaaaaaa', 1, 1, 0, 'Pending', '2026-07-19 11:54:35'),
(19, '47', 'abc', 'Kavindu Akalankaaaaaa', 0, 1, 0, 'Pending', '2026-07-19 12:22:52'),
(20, '47', 'abc', 'Kavindu Akalankaaaaaa', 0, 1, 0, 'Pending', '2026-07-19 12:38:00'),
(21, '52', 'thenushi thimanya wattegama', 'Akalanka', 1, 0, 0, 'Completed', '2026-07-19 14:27:17'),
(22, '59', 'Test Patient2', 'Kavindu Akalanka', 1, 0, 0, 'Completed', '2026-08-10 15:40:43'),
(23, '60', 'patient3', 'Katell Cooley', 1, 0, 0, 'Completed', '2026-08-17 15:09:50'),
(24, '61', 'test patient4', 'Testdoc', 1, 1, 0, 'Completed', '2026-08-19 15:12:17'),
(25, '60', 'patient3', 'Kavindu Akalanka', 1, 1, 0, 'Pending', '2026-09-17 16:07:41');

-- --------------------------------------------------------

--
-- Table structure for table `wards`
--

CREATE TABLE `wards` (
  `id` int(11) NOT NULL,
  `ward_name` varchar(100) DEFAULT NULL,
  `total_beds` int(11) DEFAULT NULL,
  `occupied_beds` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `wards`
--

INSERT INTO `wards` (`id`, `ward_name`, `total_beds`, `occupied_beds`) VALUES
(54, 'icu', 20, 11),
(62, 'General Ward', 10, 1),
(63, 'test', 100, 1),
(64, 'test', 40, 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `beds`
--
ALTER TABLE `beds`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `care_schedules`
--
ALTER TABLE `care_schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `patient_id` (`patient_id`);

--
-- Indexes for table `cms_content`
--
ALTER TABLE `cms_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `doctor_register`
--
ALTER TABLE `doctor_register`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `doctor_slots`
--
ALTER TABLE `doctor_slots`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `emergency_admissions`
--
ALTER TABLE `emergency_admissions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `laboratory_requests`
--
ALTER TABLE `laboratory_requests`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `laboratory_results`
--
ALTER TABLE `laboratory_results`
  ADD PRIMARY KEY (`id`),
  ADD KEY `request_id` (`request_id`);

--
-- Indexes for table `lab_requests`
--
ALTER TABLE `lab_requests`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `medicines`
--
ALTER TABLE `medicines`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `medicine_orders`
--
ALTER TABLE `medicine_orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `nurses`
--
ALTER TABLE `nurses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `patients`
--
ALTER TABLE `patients`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_patient_ward` (`ward_id`);

--
-- Indexes for table `patient_vitals`
--
ALTER TABLE `patient_vitals`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pharmacy_cart`
--
ALTER TABLE `pharmacy_cart`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pharmacy_orders`
--
ALTER TABLE `pharmacy_orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pharmacy_order_items`
--
ALTER TABLE `pharmacy_order_items`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prescriptions`
--
ALTER TABLE `prescriptions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prescription_items`
--
ALTER TABLE `prescription_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `prescription_id` (`prescription_id`),
  ADD KEY `medicine_id` (`medicine_id`);

--
-- Indexes for table `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `treatment_schedules`
--
ALTER TABLE `treatment_schedules`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `vitals`
--
ALTER TABLE `vitals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `patient_id` (`patient_id`);

--
-- Indexes for table `vitals_requests`
--
ALTER TABLE `vitals_requests`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `wards`
--
ALTER TABLE `wards`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=202;

--
-- AUTO_INCREMENT for table `beds`
--
ALTER TABLE `beds`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `care_schedules`
--
ALTER TABLE `care_schedules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `cms_content`
--
ALTER TABLE `cms_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `doctor_register`
--
ALTER TABLE `doctor_register`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=165;

--
-- AUTO_INCREMENT for table `doctor_slots`
--
ALTER TABLE `doctor_slots`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `emergency_admissions`
--
ALTER TABLE `emergency_admissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `laboratory_requests`
--
ALTER TABLE `laboratory_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT for table `laboratory_results`
--
ALTER TABLE `laboratory_results`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `lab_requests`
--
ALTER TABLE `lab_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `medicines`
--
ALTER TABLE `medicines`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `medicine_orders`
--
ALTER TABLE `medicine_orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `nurses`
--
ALTER TABLE `nurses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `patients`
--
ALTER TABLE `patients`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=62;

--
-- AUTO_INCREMENT for table `patient_vitals`
--
ALTER TABLE `patient_vitals`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `pharmacy_cart`
--
ALTER TABLE `pharmacy_cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pharmacy_orders`
--
ALTER TABLE `pharmacy_orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=88;

--
-- AUTO_INCREMENT for table `pharmacy_order_items`
--
ALTER TABLE `pharmacy_order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=80;

--
-- AUTO_INCREMENT for table `prescriptions`
--
ALTER TABLE `prescriptions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prescription_items`
--
ALTER TABLE `prescription_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `reports`
--
ALTER TABLE `reports`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=94;

--
-- AUTO_INCREMENT for table `staff`
--
ALTER TABLE `staff`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `treatment_schedules`
--
ALTER TABLE `treatment_schedules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `vitals`
--
ALTER TABLE `vitals`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `vitals_requests`
--
ALTER TABLE `vitals_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `wards`
--
ALTER TABLE `wards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=65;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `care_schedules`
--
ALTER TABLE `care_schedules`
  ADD CONSTRAINT `care_schedules_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`);

--
-- Constraints for table `laboratory_results`
--
ALTER TABLE `laboratory_results`
  ADD CONSTRAINT `laboratory_results_ibfk_1` FOREIGN KEY (`request_id`) REFERENCES `laboratory_requests` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `patients`
--
ALTER TABLE `patients`
  ADD CONSTRAINT `fk_patient_ward` FOREIGN KEY (`ward_id`) REFERENCES `wards` (`id`);

--
-- Constraints for table `prescription_items`
--
ALTER TABLE `prescription_items`
  ADD CONSTRAINT `prescription_items_ibfk_1` FOREIGN KEY (`prescription_id`) REFERENCES `prescriptions` (`id`),
  ADD CONSTRAINT `prescription_items_ibfk_2` FOREIGN KEY (`medicine_id`) REFERENCES `medicines` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
