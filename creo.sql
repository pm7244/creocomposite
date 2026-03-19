-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Mar 19, 2026 at 10:16 AM
-- Server version: 8.0.45-0ubuntu0.24.04.1
-- PHP Version: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `creo`
--

-- --------------------------------------------------------

--
-- Table structure for table `address`
--

CREATE TABLE `address` (
  `address_id` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `address` text COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `state` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `country` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `phone_no` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `open_time` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `geo_long` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `geo_lat` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `sort_order` int DEFAULT '0',
  `ip` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `status` tinyint(1) DEFAULT '1',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `address`
--

INSERT INTO `address` (`address_id`, `name`, `address`, `city`, `state`, `country`, `phone_no`, `open_time`, `email`, `geo_long`, `geo_lat`, `sort_order`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Head Office', '1st Floor, Sangeeta Bldg, Tagore Road, Santacruz West, Mumbai 400054, INDIA', 'Mumbai', 'Maharashtra', 'India', ' +91 9082471218', 'Monday-Friday 10.00 - 18.00 Saturday - Sunday - Closed', 'info@creocomposites.com', '72.8777', '19.0760', 1, '::1', 1, '2025-07-29 07:03:20', '2025-09-02 11:23:51'),
(2, 'Head Office mumbai', '123 Business St', 'Mumbai', 'Maharashtra', 'India', '+91-1234567890', '', 'info@example.com', '72.8777', '19.0760', 1, '::1', 1, '2025-07-29 07:03:34', '2025-07-29 07:04:36');

-- --------------------------------------------------------

--
-- Table structure for table `application`
--

CREATE TABLE `application` (
  `applicant_id` int NOT NULL,
  `image` text COLLATE utf8mb4_general_ci NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `benefits` text COLLATE utf8mb4_general_ci NOT NULL,
  `products` text COLLATE utf8mb4_general_ci NOT NULL,
  `manufacturing` text COLLATE utf8mb4_general_ci NOT NULL,
  `a_slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `tagline` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `banner_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `details_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `details_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `details_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `brochure` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `getintouch_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `application`
--

INSERT INTO `application` (`applicant_id`, `image`, `title`, `benefits`, `products`, `manufacturing`, `a_slug`, `des`, `tagline`, `banner_img`, `breadcrumb`, `details_img`, `details_title`, `details_des`, `brochure`, `getintouch_des`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/application/1.png\"]', 'Aerospace and Defense Details', '	Lightweight, high strength-to-weight ratio, corrosion & fatigue resistance, radar transparency', 'Radomes, interior panels, wing structures, fairings, missile casings, blast-resistant panels', 'Hand lay-up, Autoclave curing, Prepreg lay-up', 'aerospace-and-defence', 'Updated description', 'New catchy tagline', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Aerospace and Defense Details', '[\"images/application/1.png\"]', 'Aerospace and Defense', 'FRP (Fiber Reinforced Polymer) composites are widely used in aerospace and defense for their exceptional strength-to-weight ratio, corrosion resistance, and fatigue performance. Lightweight FRP components reduce fuel consumption and enhance operational efficiency in aircraft, helicopters, and drones. Typical applications include radomes, interior panels, floor grids, wing structures, fairings, and missile casings.  In defense, FRP materials are used for blast-resistant panels, camouflage shelters, and lightweight vehicle armor. Their ability to withstand extreme temperatures and environmental conditions makes them ideal for demanding aerospace missions. Additionally, FRP’s radar transparency and design flexibility enable the production of aerodynamic, stealth-compatible structures. With their long service life and low maintenance needs, FRP composites help improve safety, performance, and lifecycle cost-effectiveness for both civilian and military applications.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Aerospace and Defense', 'FRP (Fiber Reinforced Polymer) composites are widely used in aerospace and defense for their exceptional strength-to-weight ratio, corrosion resistance, and fatigue performance. Lightweight FRP components reduce fuel consumption and enhance operational efficiency in aircraft, helicopters, and drones. Typical applications include radomes, interior panels, floor grids, wing structures, fairings, and missile casings.  In defense, FRP materials are used for blast-resistant panels, camouflage shelters, and lightweight vehicle armor. Their ability to withstand extreme temperatures and environmental conditions makes them ideal for demanding aerospace missions. Additionally, FRP’s radar transparency and design flexibility enable the production of aerodynamic, stealth-compatible structures. With their long service life and low maintenance needs, FRP composites help improve safety, performance, and lifecycle cost-effectiveness for both civilian and military applications.', 1, '::1', '2025-07-29 11:32:04', '2025-07-29 11:32:04'),
(2, '[\"images/application/2.png\"]', 'Mass Transportation', 'Corrosion resistance, weight reduction for fuel efficiency, vibration damping, fire-retardant', 'Cable trays, flooring panels, wall claddings, handrails, roof panels, train nose cones', 'Pultrusion, Vacuum infusion, Hand lay-up', 'mass-transportation', 'Updated description', 'New catchy tagline', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Mass Transportation', '[\"images/application/2.png\"]', 'Mass Transportation', 'In mass transportation, FRP composites provide lightweight, durable, and corrosion-resistant solutions for railways, metros, buses, and trams. Their high mechanical strength allows for thinner, lighter structures without compromising safety or performance. FRP products in this sector include cable trays, flooring panels, interior wall claddings, handrails, seating structures, roof panels, and aerodynamic front-end nose cones for trains. Their non-conductive and fire-retardant properties enhance passenger safety, while vibration damping improves ride comfort. FRP’s resistance to weathering, UV radiation, and chemical exposure makes it ideal for both indoor and outdoor transit applications. By reducing vehicle weight, FRP helps improve fuel efficiency or battery range, making it an essential material in the shift toward greener transportation systems. Moreover, its design flexibility enables streamlined, aesthetic interiors and exteriors that meet modern urban transit requirements.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Mass Transportation', 'In mass transportation, FRP composites provide lightweight, durable, and corrosion-resistant solutions for railways, metros, buses, and trams. Their high mechanical strength allows for thinner, lighter structures without compromising safety or performance. FRP products in this sector include cable trays, flooring panels, interior wall claddings, handrails, seating structures, roof panels, and aerodynamic front-end nose cones for trains. Their non-conductive and fire-retardant properties enhance passenger safety, while vibration damping improves ride comfort. FRP’s resistance to weathering, UV radiation, and chemical exposure makes it ideal for both indoor and outdoor transit applications. By reducing vehicle weight, FRP helps improve fuel efficiency or battery range, making it an essential material in the shift toward greener transportation systems. Moreover, its design flexibility enables streamlined, aesthetic interiors and exteriors that meet modern urban transit requirements.', 1, '::1', '2025-07-29 11:32:07', '2025-07-29 11:32:07'),
(3, '[\"images/application/8.png\"]', 'Water & Sewage System', '	Corrosion-proof, chemical resistance, long life, non-slip, low maintenance', 'Manhole covers, gully gratings, drainage channels, sewage tanks, handrails, walkways', 'Compression molding, Pultrusion, Filament winding', 'water-and-sewage-system', 'Updated description', 'New catchy tagline', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Water & Sewage System', '[\"images/application/8.png\"]', 'Water and Sewage Systems', 'FRP composites are highly valued in water and sewage infrastructure for their corrosion resistance, long service life, and low maintenance needs. Unlike steel or concrete, FRP is unaffected by rust, chemical attack, or biological degradation, ensuring reliability in harsh environments. Typical applications include manhole covers, gully gratings, drainage channels, sewage treatment tanks, pipe systems, handrails, and walkways for treatment plants. FRP’s lightweight nature simplifies installation and reduces overall project costs, especially in remote or difficult-to-access locations. Its high load-bearing capacity and non-slip surfaces enhance safety in wet, hazardous areas. Customizable shapes, colors, and sizes allow FRP products to integrate seamlessly into urban infrastructure while meeting BS EN 124:2015 standards. These features make FRP an increasingly preferred choice for sustainable, high-performance water and wastewater management systems.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Water and Sewage Systems', 'FRP composites are highly valued in water and sewage infrastructure for their corrosion resistance, long service life, and low maintenance needs. Unlike steel or concrete, FRP is unaffected by rust, chemical attack, or biological degradation, ensuring reliability in harsh environments. Typical applications include manhole covers, gully gratings, drainage channels, sewage treatment tanks, pipe systems, handrails, and walkways for treatment plants. FRP’s lightweight nature simplifies installation and reduces overall project costs, especially in remote or difficult-to-access locations. Its high load-bearing capacity and non-slip surfaces enhance safety in wet, hazardous areas. Customizable shapes, colors, and sizes allow FRP products to integrate seamlessly into urban infrastructure while meeting BS EN 124:2015 standards. These features make FRP an increasingly preferred choice for sustainable, high-performance water and wastewater management systems.', 1, '::1', '2025-07-29 11:32:08', '2025-07-29 11:32:08'),
(4, '[\"images/application/5.png\"]', 'Electrical and Electronics, Telecom', 'Electrical insulation, RF transparency, weather resistance, lightweight installation', 'Cable trays, ladders, utility poles, enclosures, antenna radomes, cross-arms', 'Pultrusion, Resin transfer molding (RTM), Hand lay-up', 'electrical-and-electronics-telecom', 'Updated description', 'New catchy tagline', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Electrical and Electronics, Telecom', '[\"images/application/5.png\"]', 'Electrical, Electronics, and Telecom', 'FRP composites are indispensable in the electrical, electronics, and telecom sectors due to their excellent electrical insulation, high mechanical strength, and weather resistance. Common applications include FRP cable trays, ladders, utility poles, enclosures, and antenna radomes. In telecom, FRP’s radio frequency transparency supports high-performance antenna housings, while its non-conductive nature prevents signal interference. In electrical infrastructure, FRP poles and cross-arms replace traditional metal for improved safety and corrosion resistance, especially in coastal and industrial zones. Equipment housings and panel boards made from FRP protect sensitive electronics from moisture, dust, and UV exposure. Lightweight yet robust, FRP products simplify installation in challenging terrains while offering a long operational lifespan. The material’s adaptability to custom designs ensures it meets the precise technical requirements of rapidly evolving power and communication networks.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Electrical, Electronics, and Telecom', 'FRP composites are indispensable in the electrical, electronics, and telecom sectors due to their excellent electrical insulation, high mechanical strength, and weather resistance. Common applications include FRP cable trays, ladders, utility poles, enclosures, and antenna radomes. In telecom, FRP’s radio frequency transparency supports high-performance antenna housings, while its non-conductive nature prevents signal interference. In electrical infrastructure, FRP poles and cross-arms replace traditional metal for improved safety and corrosion resistance, especially in coastal and industrial zones. Equipment housings and panel boards made from FRP protect sensitive electronics from moisture, dust, and UV exposure. Lightweight yet robust, FRP products simplify installation in challenging terrains while offering a long operational lifespan. The material’s adaptability to custom designs ensures it meets the precise technical requirements of rapidly evolving power and communication networks.', 1, '::1', '2025-07-29 11:32:10', '2025-07-29 11:32:10'),
(5, '[\"images/application/7.png\"]', 'Oil , Gas , Renewable Energy', 'Corrosion resistance in saline/chemical environments, non-sparking, UV resistance', 'Offshore platforms, cable trays, pipe systems, storage tanks, wind turbine blades', 'Filament winding, Vacuum infusion, Pultrusion', 'oil-gas-renewable-energy', 'Updated description', 'New catchy tagline', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Oil , Gas , Renewable Energy', '[\"images/application/7.png\"]', 'Oil, Gas, and Renewable Energy', 'FRP composites deliver exceptional performance in oil, gas, and renewable energy applications where corrosion resistance, chemical durability, and mechanical strength are critical. In the oil and gas sector, FRP is used for offshore platforms, cable trays, handrails, pipe systems, and chemical storage tanks, offering superior performance in saline and high-humidity environments. For renewable energy, FRP plays a vital role in wind turbine blades, solar panel mounting structures, tidal energy platforms, and hydrogen storage tanks. The material’s lightweight properties enable easier transport and installation, reducing operational downtime. FRP structures are non-sparking and maintenance-friendly, ensuring safety in hazardous zones. Its ability to perform reliably under extreme temperatures and UV exposure makes it ideal for both conventional and green energy projects, supporting long-term sustainability and reduced lifecycle costs.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Oil, Gas, and Renewable Energy', 'FRP composites deliver exceptional performance in oil, gas, and renewable energy applications where corrosion resistance, chemical durability, and mechanical strength are critical. In the oil and gas sector, FRP is used for offshore platforms, cable trays, handrails, pipe systems, and chemical storage tanks, offering superior performance in saline and high-humidity environments. For renewable energy, FRP plays a vital role in wind turbine blades, solar panel mounting structures, tidal energy platforms, and hydrogen storage tanks. The material’s lightweight properties enable easier transport and installation, reducing operational downtime. FRP structures are non-sparking and maintenance-friendly, ensuring safety in hazardous zones. Its ability to perform reliably under extreme temperatures and UV exposure makes it ideal for both conventional and green energy projects, supporting long-term sustainability and reduced lifecycle costs.', 1, '::1', '2025-07-29 11:32:10', '2025-07-29 11:32:10'),
(6, '[\"images/application/3.png\"]', 'Automobile & EV', 'Lightweight for fuel efficiency, corrosion resistance, electrical insulation', 'Body panels, bumpers, roof systems, charging station enclosures, battery casings', 'Resin transfer molding (RTM), SMC molding, Pultrusion', 'automobile-and-ev', 'Updated description', 'New catchy tagline', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Automobile & EV', '[\"images/application/8.png\"]', 'Automobile and EV Infrastructure', 'FRP composites are transforming the automotive and EV infrastructure sectors by enabling lighter, stronger, and more efficient designs. In vehicles, FRP is used for body panels, bumpers, roof systems, structural reinforcements, and interior trims, reducing overall weight and improving fuel efficiency or battery range. For EV infrastructure, FRP is ideal for charging station enclosures, cable management systems, battery casings, and protective covers. Its corrosion resistance ensures long-term durability in outdoor environments, while electrical insulation enhances safety in high-voltage applications. FRP’s design flexibility allows for aerodynamic shapes and integrated features that improve both aesthetics and performance. By enabling lightweight construction without sacrificing strength, FRP supports the development of eco-friendly transportation systems and infrastructure that meet modern performance, safety, and sustainability standards.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Automobile and EV Infrastructure', 'FRP composites are transforming the automotive and EV infrastructure sectors by enabling lighter, stronger, and more efficient designs. In vehicles, FRP is used for body panels, bumpers, roof systems, structural reinforcements, and interior trims, reducing overall weight and improving fuel efficiency or battery range. For EV infrastructure, FRP is ideal for charging station enclosures, cable management systems, battery casings, and protective covers. Its corrosion resistance ensures long-term durability in outdoor environments, while electrical insulation enhances safety in high-voltage applications. FRP’s design flexibility allows for aerodynamic shapes and integrated features that improve both aesthetics and performance. By enabling lightweight construction without sacrificing strength, FRP supports the development of eco-friendly transportation systems and infrastructure that meet modern performance, safety, and sustainability standards.', 1, '::1', '2025-07-29 11:32:10', '2025-07-29 11:32:10'),
(7, '[\"images/application/4.png\"]', 'Building Construction & Architecture', 'Durable, customizable shapes/colors, UV & moisture resistance, fire-retardant', 'Façade panels, roofing sheets, window frames, structural beams, handrails', 'Pultrusion, Hand lay-up, Vacuum infusion', 'building-construction-and-architecture', 'Short description about John Doe', 'Innovator & Developer', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Building Construction & Architecture', '[\"images/application/4.png\"]', 'Building Construction & Architecture', 'In building construction and architecture, FRP composites offer innovative solutions that combine strength, aesthetics, and longevity. Applications include façade panels, roofing sheets, canopies, window frames, stair treads, handrails, and structural profiles like beams and columns. FRP’s resistance to corrosion, moisture, and UV degradation makes it ideal for both indoor and outdoor use, especially in coastal or high-humidity regions. The material can be molded into complex shapes, enabling architects to achieve unique designs without compromising structural integrity. FRP panels can also be manufactured in various colors and finishes to match aesthetic requirements while maintaining durability. Lightweight yet strong, FRP reduces structural loads and eases installation. Fire-retardant and non-conductive properties further enhance building safety, making FRP a preferred choice for modern, sustainable, and maintenance-free construction solutions.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Building Construction & Architecture', 'In building construction and architecture, FRP composites offer innovative solutions that combine strength, aesthetics, and longevity. Applications include façade panels, roofing sheets, canopies, window frames, stair treads, handrails, and structural profiles like beams and columns. FRP’s resistance to corrosion, moisture, and UV degradation makes it ideal for both indoor and outdoor use, especially in coastal or high-humidity regions. The material can be molded into complex shapes, enabling architects to achieve unique designs without compromising structural integrity. FRP panels can also be manufactured in various colors and finishes to match aesthetic requirements while maintaining durability. Lightweight yet strong, FRP reduces structural loads and eases installation. Fire-retardant and non-conductive properties further enhance building safety, making FRP a preferred choice for modern, sustainable, and maintenance-free construction solutions.', 1, '::1', '2025-08-22 15:37:42', '2025-08-22 15:37:42'),
(8, '[\"images/application/6.png\"]', 'Marine & Offshore\r\n\r\n', '	Saltwater corrosion resistance, lightweight, low maintenance, non-magnetic', 'Boat hulls, decks, gangways, ladders, gratings, subsea pipes', 'Hand lay-up, Vacuum infusion, Filament winding', 'marine-and-offshore', 'Short description about John Doe', 'Innovator & Developer', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Marine & Offshore\r\n\r\n', '[\"images/application/6.png\"]', 'Marine & Offshore\r\n\r\n', 'FRP composites are extensively used in marine and offshore applications due to their resistance to saltwater corrosion, high strength-to-weight ratio, and low maintenance requirements. Typical products include boat hulls, decks, gangways, ladders, handrails, gratings, and offshore platform structures. FRP is also used for subsea pipes, buoyancy modules, and fenders. Its non-magnetic and non-sparking properties are critical for safety in sensitive operations. Unlike steel, FRP does not require frequent painting or anti-corrosion treatments, lowering maintenance costs. In offshore oil, gas, and wind energy installations, FRP ensures reliability under harsh environmental conditions, including high humidity, UV exposure, and wave impact. Its lightweight nature facilitates easier transport and installation on remote platforms or ships. With proven performance and design flexibility, FRP has become a material of choice in the global marine industry.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Marine & Offshore\r\n\r\n', 'FRP composites are extensively used in marine and offshore applications due to their resistance to saltwater corrosion, high strength-to-weight ratio, and low maintenance requirements. Typical products include boat hulls, decks, gangways, ladders, handrails, gratings, and offshore platform structures. FRP is also used for subsea pipes, buoyancy modules, and fenders. Its non-magnetic and non-sparking properties are critical for safety in sensitive operations. Unlike steel, FRP does not require frequent painting or anti-corrosion treatments, lowering maintenance costs. In offshore oil, gas, and wind energy installations, FRP ensures reliability under harsh environmental conditions, including high humidity, UV exposure, and wave impact. Its lightweight nature facilitates easier transport and installation on remote platforms or ships. With proven performance and design flexibility, FRP has become a material of choice in the global marine industry.', 1, '::1', '2025-08-22 15:37:42', '2025-08-22 15:37:42'),
(9, '[\"images/application/9.png\"]', 'Infrastructure\r\n\r\n', 'Corrosion resistance, lightweight, long lifespan, low maintenance, high load-bearing', 'Re-bars, bridge decks, pedestrian walkways, crash barriers, poles, guard rails', 'Pultrusion, Filament winding, Compression molding', 'infrastructure', 'Short description about John Doe', 'Innovator & Developer', '[\"images/bg/breadcrumb-bg-01.png\"]', 'infrastructure\r\n\r\n', '[\"images/application/9.png\"]', 'Infrastructure\r\n\r\n', 'FRP composites are extensively used in marine and offshore applications due to their resistance to saltwater corrosion, high strength-to-weight ratio, and low maintenance requirements. Typical products include boat hulls, decks, gangways, ladders, handrails, gratings, and offshore platform structures. FRP is also used for subsea pipes, buoyancy modules, and fenders. Its non-magnetic and non-sparking properties are critical for safety in sensitive operations. Unlike steel, FRP does not require frequent painting or anti-corrosion treatments, lowering maintenance costs. In offshore oil, gas, and wind energy installations, FRP ensures reliability under harsh environmental conditions, including high humidity, UV exposure, and wave impact. Its lightweight nature facilitates easier transport and installation on remote platforms or ships. With proven performance and design flexibility, FRP has become a material of choice in the global marine industry.', '[\"pdf/VERTICLESComet.pdf\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 'Infrastructure\r\n\r\n', 'FRP composites are extensively used in marine and offshore applications due to their resistance to saltwater corrosion, high strength-to-weight ratio, and low maintenance requirements. Typical products include boat hulls, decks, gangways, ladders, handrails, gratings, and offshore platform structures. FRP is also used for subsea pipes, buoyancy modules, and fenders. Its non-magnetic and non-sparking properties are critical for safety in sensitive operations. Unlike steel, FRP does not require frequent painting or anti-corrosion treatments, lowering maintenance costs. In offshore oil, gas, and wind energy installations, FRP ensures reliability under harsh environmental conditions, including high humidity, UV exposure, and wave impact. Its lightweight nature facilitates easier transport and installation on remote platforms or ships. With proven performance and design flexibility, FRP has become a material of choice in the global marine industry.', 1, '::1', '2025-08-22 15:37:42', '2025-08-22 15:37:42');

-- --------------------------------------------------------

--
-- Table structure for table `blog`
--

CREATE TABLE `blog` (
  `blog_id` int NOT NULL,
  `author_photo` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `author_name` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `title` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `tag` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `display_date` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `blog`
--

INSERT INTO `blog` (`blog_id`, `author_photo`, `author_name`, `title`, `des`, `tag`, `display_date`, `slug`, `status`, `ip`, `updated_at`, `created_at`) VALUES
(1, '[\"blog-thumb-08.png\"]', 'John Doe', 'The Future of Tech', 'A deep dive into the upcoming tech trends.', 'technology, future', '2025-07-28', 'future-of-tech', 1, '::ffff:127.0.0.1', '2025-07-29 09:52:37', '2025-07-29 09:52:37'),
(2, '[\"blog-thumb-09.png\"]', 'John Doe', 'The Future of Tech', 'A deep dive into the upcoming tech trends.', 'technology, future', '2025-07-28', 'future-of-tech', 1, '::ffff:127.0.0.1', '2025-07-29 09:52:39', '2025-07-29 09:52:39'),
(3, '[\"blog-thumb-08.png\"]', 'Rahul Doe', 'The Future of Tech', 'A deep dive into the upcoming tech trends.', 'technology, future', '2025-07-28', 'future-of-tech', 1, '::ffff:127.0.0.1', '2025-07-29 09:53:21', '2025-07-29 09:53:21');

-- --------------------------------------------------------

--
-- Table structure for table `contact_form`
--

CREATE TABLE `contact_form` (
  `c_id` int NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(15) COLLATE utf8mb4_general_ci NOT NULL,
  `subject` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_form`
--

INSERT INTO `contact_form` (`c_id`, `name`, `email`, `phone`, `subject`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(74, 'Gary Charles', 'gary_charles@dominatebanners.com', '8054002077', 'We can place your website banner on top position in search engines when someone searches your keywords.\nIf you are interested, fill online quote form on our website or send us your keywords and we\'ll tell you guaranteed amount of traffic that you can get.\nYou can do online demo on our website and see how your website will appear on top of search engines.', '170.231.251.95', 1, '2025-10-05 23:06:09', '2025-10-05 23:06:09'),
(75, 'Gary Charles', 'gary_charles@dominatebanners.com', '8054002077', 'We can place your website banner on top position in search engines when someone searches your keywords.\r\nIf you are interested, fill online quote form on our website or send us your keywords and we\'ll tell you guaranteed amount of traffic that you can get.\r\nYou can do online demo on our website and see how your website will appear on top of search engines.', '170.231.251.95', 1, '2025-10-05 23:06:09', '2025-10-05 23:06:09'),
(76, 'Gary Charles', 'gary_charles@dominatebanners.com', '8054002077', 'We can place your website banner on top position in search engines when someone searches your keywords.\r\nIf you are interested, fill online quote form on our website or send us your keywords and we\'ll tell you guaranteed amount of traffic that you can get.\r\nYou can do online demo on our website and see how your website will appear on top of search engines.', '170.231.251.95', 1, '2025-10-05 23:06:09', '2025-10-05 23:06:09'),
(77, 'Jamila Brauer', 'jamila.brauer72@gmail.com', '4129805680', 'Working hard every day but still barely moving forward? It’s time to stop the endless grind.\r\nDiscover how people are earning real money from trading — no office, no boss, no limits.\r\n\r\nOne simple app could be your ticket to financial freedom: https://youtu.be/VmHYisHHOtU\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nto UNSUBSCRIBE:\r\nhttps://casatemporada.site/unsubscribe?domain=creocomposites.com\r\nAddress: 108 West Street Comstock Park, MI 48721', '65.111.13.106', 1, '2025-10-27 04:01:47', '2025-10-27 04:01:47'),
(78, 'Janelle Lindley', 'janelle.lindley@msn.com', '3109886383', 'Start Your Own AI SaaS Agency & Charge Your Clients $497-$2997 For Creating 1 Single App… \r\nOr Sell Them on Fiverr, Upwork, Your Website, \r\nor As Monthly Subscription – For Fastest 6-Figure Passive Income!\r\n\r\nhttps://goldsolutions.pro/MagicAppsAI\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nto UNSUBSCRIBE:\r\nhttps://smartexperts.pro/unsubscribe?domain=creocomposites.com\r\nAddress: 209 West Street Comstock Park, MI 49321', '154.213.161.104', 1, '2025-11-03 08:47:19', '2025-11-03 08:47:19'),
(79, 'Ginger Vallery', 'joel.fox.1965+creocomposites.com@gmail.com', '7176624731', 'Discover The Easy New Way We’re Getting Paid Multiple Times A Day From A Hidden Source!\r\nhttps://www.novaai.expert/TheHiddenGoldmine\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nto UNSUBSCRIBE:\r\nhttps://www.novaai.expert/unsubscribe?domain=creocomposites.com\r\nAddress: 209 West Street Comstock Park, MI 49321', '45.3.48.2', 1, '2025-11-03 18:55:40', '2025-11-03 18:55:40'),
(80, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'If I could get your business in front of hundreds of local searchers by tomorrow - would you be open to a short call today?', '45.86.16.217', 1, '2025-11-04 12:37:55', '2025-11-04 12:37:55'),
(81, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'If I could get your business in front of hundreds of local searchers by tomorrow - would you be open to a short call today?', '45.86.16.217', 1, '2025-11-04 12:37:55', '2025-11-04 12:37:55'),
(82, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'If I could get your business in front of hundreds of local searchers by tomorrow - would you be open to a short call today?', '45.86.16.217', 1, '2025-11-04 12:37:55', '2025-11-04 12:37:55'),
(83, 'Chana Trego', 'chana.trego@gmail.com', '2297925724', 'We flipped the game on its head.\r\nWe give people what they want BEFORE they buy!?!?\r\nThe Money comes in for us 500 a pop all day every day!\r\n\r\nhttps://smartexperts.pro/500aPop\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nto UNSUBSCRIBE:\r\nhttps://smartexperts.pro/unsubscribe?domain=creocomposites.com\r\nAddress: 209 West Street Comstock Park, MI 49321', '152.232.74.219', 1, '2025-11-11 06:22:13', '2025-11-11 06:22:13'),
(84, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:03', '2025-11-17 05:33:03'),
(85, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:03', '2025-11-17 05:33:03'),
(86, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:03', '2025-11-17 05:33:03'),
(87, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:08', '2025-11-17 05:33:08'),
(88, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:08', '2025-11-17 05:33:08'),
(89, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:08', '2025-11-17 05:33:08'),
(90, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:13', '2025-11-17 05:33:13'),
(91, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:13', '2025-11-17 05:33:13'),
(92, 'ttlVkLKsiECaudKyzDtSp', 'dirafejod82@gmail.com', '5157712522', 'vIWblNOXrOXSOhBKB', '80.85.246.214', 1, '2025-11-17 05:33:13', '2025-11-17 05:33:13'),
(93, 'Marcus Palmer', 'marcus.palmer@jmailservice.com', '8054002077', 'Our ad placements send qualified visitors to your site in less than a day.\nWhen\'s a good time for a short chat?', '143.137.165.111', 1, '2025-11-19 19:46:42', '2025-11-19 19:46:42'),
(94, 'Marcus Palmer', 'marcus.palmer@jmailservice.com', '8054002077', 'Our ad placements send qualified visitors to your site in less than a day.\r\nWhen\'s a good time for a short chat?', '143.137.165.111', 1, '2025-11-19 19:46:43', '2025-11-19 19:46:43'),
(95, 'Marcus Palmer', 'marcus.palmer@jmailservice.com', '8054002077', 'Our ad placements send qualified visitors to your site in less than a day.\r\nWhen\'s a good time for a short chat?', '143.137.165.111', 1, '2025-11-19 19:46:43', '2025-11-19 19:46:43'),
(96, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:28', '2025-11-29 15:12:28'),
(97, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:28', '2025-11-29 15:12:28'),
(98, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:28', '2025-11-29 15:12:28'),
(99, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:33', '2025-11-29 15:12:33'),
(100, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:33', '2025-11-29 15:12:33'),
(101, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:34', '2025-11-29 15:12:34'),
(102, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:39', '2025-11-29 15:12:39'),
(103, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:39', '2025-11-29 15:12:39'),
(104, 'zfVRsCkpFMcCbXkrqbEhA', 'yewubal766@gmail.com', '2437766702', 'vYWcjjHAzzxMdhdiGVg', '185.245.104.75', 1, '2025-11-29 15:12:39', '2025-11-29 15:12:39'),
(105, 'Christopher Hughes', 'christopher.hughes@jmailservice.com', '8054002077', 'We can place your company ahead of competitors in search - and you\'ll see it live within 24 hours.\nLet\'s chat for 10 minutes?', '193.34.72.28', 1, '2025-12-10 12:13:54', '2025-12-10 12:13:54'),
(106, 'Christopher Hughes', 'christopher.hughes@jmailservice.com', '8054002077', 'We can place your company ahead of competitors in search - and you\'ll see it live within 24 hours.\r\nLet\'s chat for 10 minutes?', '193.34.72.28', 1, '2025-12-10 12:13:54', '2025-12-10 12:13:54'),
(107, 'Christopher Hughes', 'christopher.hughes@jmailservice.com', '8054002077', 'We can place your company ahead of competitors in search - and you\'ll see it live within 24 hours.\r\nLet\'s chat for 10 minutes?', '193.34.72.28', 1, '2025-12-10 12:13:55', '2025-12-10 12:13:55'),
(108, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'If I could get your business in front of hundreds of local searchers by tomorrow - would you be open to a short call today?', '170.247.222.149', 1, '2025-12-10 12:14:02', '2025-12-10 12:14:02'),
(109, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'If I could get your business in front of hundreds of local searchers by tomorrow - would you be open to a short call today?', '170.247.222.149', 1, '2025-12-10 12:14:03', '2025-12-10 12:14:03'),
(110, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'If I could get your business in front of hundreds of local searchers by tomorrow - would you be open to a short call today?', '170.247.222.149', 1, '2025-12-10 12:14:05', '2025-12-10 12:14:05'),
(111, 'sryFSgtmPIWFQTiIfnxt', 'adexarug94@gmail.com', '5877493205', 'oTrkKdqDASDORaEpY', '109.70.100.7', 1, '2025-12-24 04:20:53', '2025-12-24 04:20:53'),
(112, 'sryFSgtmPIWFQTiIfnxt', 'adexarug94@gmail.com', '5877493205', 'oTrkKdqDASDORaEpY', '185.243.218.229', 1, '2025-12-24 04:20:53', '2025-12-24 04:20:53'),
(113, 'Arielle Dickson', 'arielle.dickson@googlemail.com', '7040486724', 'Hi,\r\n\r\nFull-time Digital Marketing Assistant for $250/month, first month\r\nfree.\r\nCovers SEO, ads, email, social media, and daily marketing tasks.\r\nFill out the form to get started.\r\n\r\nDirect Google link: https://docs.google.com/forms/d/e/1FAIpQLSdfVsEbHZ8ONCILtiWxC8Nz4dMDX4XytsWbDm9ZehvJq0dshA/viewform\r\n\r\nGLE Link to Google Forms: https://forms.gle/hUcK6pGk3DeYNonL7\r\n\r\nShort link: https://shorturl.at/sIc0l', '45.3.33.154', 1, '2025-12-28 02:19:42', '2025-12-28 02:19:42'),
(114, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'We make it easy for your business to be seen first and chosen first. You pick the keywords, and we put your banner at the top of search results - usually live within 24 hours.\n\nNo contracts, no long setup - just traffic and visibility.\nWould you like me to prepare a few keyword options for your business?', '91.242.73.107', 1, '2025-12-29 12:41:31', '2025-12-29 12:41:31'),
(115, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'We make it easy for your business to be seen first and chosen first. You pick the keywords, and we put your banner at the top of search results - usually live within 24 hours.\r\n\r\nNo contracts, no long setup - just traffic and visibility.\r\nWould you like me to prepare a few keyword options for your business?', '91.242.73.107', 1, '2025-12-29 12:41:33', '2025-12-29 12:41:33'),
(116, 'Benjamin Clarke', 'benjamin.clarke@jmailservice.com', '8054002077', 'We make it easy for your business to be seen first and chosen first. You pick the keywords, and we put your banner at the top of search results - usually live within 24 hours.\r\n\r\nNo contracts, no long setup - just traffic and visibility.\r\nWould you like me to prepare a few keyword options for your business?', '91.242.73.107', 1, '2025-12-29 12:41:34', '2025-12-29 12:41:34'),
(117, 'Gabrielle Simmons', 'gabrielle.simmons@jmailservice.com', '8054002077', 'Imagine showing up first whenever someone searches for your product or service - that\'s what we make happen.\n\nWe launch campaigns in less than 24 hours, and you\'ll immediately start seeing targeted visitors coming to your site.\nCan I show you how easy it is to get started?', '191.102.155.142', 1, '2026-01-05 11:41:11', '2026-01-05 11:41:11'),
(118, 'Gabrielle Simmons', 'gabrielle.simmons@jmailservice.com', '8054002077', 'Imagine showing up first whenever someone searches for your product or service - that\'s what we make happen.\r\n\r\nWe launch campaigns in less than 24 hours, and you\'ll immediately start seeing targeted visitors coming to your site.\r\nCan I show you how easy it is to get started?', '191.102.155.142', 1, '2026-01-05 11:41:12', '2026-01-05 11:41:12'),
(119, 'Gabrielle Simmons', 'gabrielle.simmons@jmailservice.com', '8054002077', 'Imagine showing up first whenever someone searches for your product or service - that\'s what we make happen.\r\n\r\nWe launch campaigns in less than 24 hours, and you\'ll immediately start seeing targeted visitors coming to your site.\r\nCan I show you how easy it is to get started?', '191.102.155.142', 1, '2026-01-05 11:41:12', '2026-01-05 11:41:12'),
(120, 'Joseph Matthews', 'joseph.matthews@jmailservice.com', '8054002077', 'We specialize in putting businesses like yours right at the top of search results. Setup is fast and effortless.\nIs this something you\'d like to explore?', '132.255.135.145', 1, '2026-02-13 02:38:47', '2026-02-13 02:38:47'),
(121, 'Joseph Matthews', 'joseph.matthews@jmailservice.com', '8054002077', 'We specialize in putting businesses like yours right at the top of search results. Setup is fast and effortless.\r\nIs this something you\'d like to explore?', '132.255.135.145', 1, '2026-02-13 02:38:47', '2026-02-13 02:38:47'),
(122, 'Joseph Matthews', 'joseph.matthews@jmailservice.com', '8054002077', 'We specialize in putting businesses like yours right at the top of search results. Setup is fast and effortless.\r\nIs this something you\'d like to explore?', '132.255.135.145', 1, '2026-02-13 02:38:49', '2026-02-13 02:38:49'),
(123, 'William Grant', 'william.grant@jmailservice.com', '8054002077', 'We drive targeted visitors straight to your website - and your campaign can go live by tomorrow.\nCan I send you a quick example?', '191.102.155.4', 1, '2026-02-25 01:04:31', '2026-02-25 01:04:31'),
(124, 'William Grant', 'william.grant@jmailservice.com', '8054002077', 'We drive targeted visitors straight to your website - and your campaign can go live by tomorrow.\r\nCan I send you a quick example?', '191.102.155.4', 1, '2026-02-25 01:04:31', '2026-02-25 01:04:31'),
(125, 'William Grant', 'william.grant@jmailservice.com', '8054002077', 'We drive targeted visitors straight to your website - and your campaign can go live by tomorrow.\r\nCan I send you a quick example?', '191.102.155.4', 1, '2026-02-25 01:04:31', '2026-02-25 01:04:31'),
(126, 'Gemma Marshall', 'gemmamarshall811@gmail.com', '9924918168', 'Hi,\r\n\r\nAre you looking to grow your Instagram audience (or perhaps launch a new page)?\r\n\r\nWe run a manual Instagram service that acts as your dedicated assistant. We can build your profile from scratch or grow your existing account by 300+ real followers a month.\r\n\r\nMind if I send over the details?\r\n\r\nNote: We also work with Youtube Channels.\r\n\r\nKind Regards,\r\nGemma\r\n\r\nhttps://unsubscribe.social/unsubscribe.php?d=creocomposites.com', '191.102.165.198', 1, '2026-03-15 14:39:33', '2026-03-15 14:39:33');

-- --------------------------------------------------------

--
-- Table structure for table `partners`
--

CREATE TABLE `partners` (
  `id` int NOT NULL,
  `logo` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `partners`
--

INSERT INTO `partners` (`id`, `logo`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/brand/brand-thumb-16.png\"]', 1, '::1', '2025-07-31 15:35:11', '2025-07-31 15:35:11'),
(2, '[\"images/brand/brand-thumb-17.png\"]', 1, '::1', '2025-07-31 15:35:35', '2025-07-31 15:35:35'),
(3, '[\"images/brand/brand-thumb-18.png\"]', 1, '::1', '2025-07-31 15:35:35', '2025-07-31 15:35:35'),
(4, '[\"images/brand/brand-thumb-20.png\"]', 1, '::1', '2025-07-31 15:35:36', '2025-07-31 15:35:36'),
(5, '[\"images/brand/b21.png\"]', 1, '::1', '2025-07-31 15:35:38', '2025-07-31 15:35:38');

-- --------------------------------------------------------

--
-- Table structure for table `partners1`
--

CREATE TABLE `partners1` (
  `id` int NOT NULL,
  `logo` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `partners1`
--

INSERT INTO `partners1` (`id`, `logo`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"brand-thumb-17.png\"]', 1, '::1', '2025-07-31 15:35:11', '2025-07-31 15:35:11'),
(2, '[\"brand-thumb-18.png\"]', 1, '::1', '2025-07-31 15:35:35', '2025-07-31 15:35:35'),
(3, '[\"brand-thumb-19.png\"]', 1, '::1', '2025-07-31 15:35:35', '2025-07-31 15:35:35'),
(4, '[\"brand-thumb-20.png\"]', 1, '::1', '2025-07-31 15:35:36', '2025-07-31 15:35:36'),
(5, '[\"b21.png\"]', 1, '::1', '2025-07-31 15:35:38', '2025-07-31 15:35:38');

-- --------------------------------------------------------

--
-- Table structure for table `partner_form`
--

CREATE TABLE `partner_form` (
  `p_id` int NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` int NOT NULL,
  `comapny_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `service_list` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `subject` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `message` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint(1) NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `partner_form`
--

INSERT INTO `partner_form` (`p_id`, `name`, `email`, `phone`, `comapny_name`, `service_list`, `subject`, `message`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, 'ytguyy uytuutu', 'Kunal@cometdigisol.com', 2147483647, 'uytgutuu', 'distributor', 'asdasda', '', 1, '::1', '2025-08-29 09:52:09', '2025-08-29 15:22:09');

-- --------------------------------------------------------

--
-- Table structure for table `service`
--

CREATE TABLE `service` (
  `s_id` int NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `image` text COLLATE utf8mb4_general_ci NOT NULL,
  `tag` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `banner_img` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `detail_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `detail_title` varchar(700) COLLATE utf8mb4_general_ci NOT NULL,
  `detail_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `getintouch_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `service`
--

INSERT INTO `service` (`s_id`, `title`, `des`, `image`, `tag`, `slug`, `banner_img`, `breadcrumb`, `detail_img`, `detail_title`, `detail_des`, `getintouch_des`, `meta_title`, `meta_des`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Designing', 'Our design services offer CAD modeling, prototyping, FEA analysis, reverse engineering, optimization, structural design, validation, simulation, and drafting.', '[\"images/services/design.avif\"]', 'Designing', 'designing', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Designing', '[\"images/services/design.avif\"]', 'Designing Services', 'Our designing services offer end-to-end engineering and product development solutions, ensuring precision, performance, and manufacturability. We combine advanced CAD modelling, rapid prototyping, and surface modelling with powerful simulation tools such as Finite Element Analysis (FEA) and Computational Fluid Dynamics (CFD) to predict and optimize product performance. Our capabilities include reverse engineering for legacy or competitor products, design optimization for cost and efficiency, and Design for Manufacturability (DFM) to streamline production. We perform detailed structural analysis and comprehensive design validation to guarantee safety, reliability, and compliance with industry standards. From concept to production-ready designs, we deliver innovative, practical, and high-quality solutions that empower clients across diverse industrial sectors.', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', '', '', '103.124.205.112', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(2, 'Sourcing', 'We provide global sourcing of composite materials ensuring quality, cost-effectiveness, timely delivery, and supply reliability.', '[\"images/services/sourcing.avif\"]', 'Sourcing', 'sourcing', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Sourcing', '[\"images/services/sourcing.avif\"]', 'Global Sourcing Services', 'Our global sourcing services specialize in providing high-quality composite materials tailored to meet diverse industry requirements. Leveraging an extensive network of trusted international suppliers, we ensure access to premium materials at competitive prices without compromising on quality. Our approach focuses on delivering cost-effective solutions through strategic supplier selection, bulk procurement advantages, and value-driven negotiations. We prioritize timely delivery through efficient logistics planning and proactive supply chain management, ensuring uninterrupted project execution. With expertise in market intelligence, quality control, and compliance with international standards, we offer a reliable and transparent sourcing process. From material selection to final delivery, we provide end-to-end support, enabling clients to achieve operational efficiency, cost savings, and consistent product excellence.', '', '', '', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(3, 'Joint Venture', 'We invite strategic joint venture opportunities in India, partnering with organizations \nseeking to expand into advanced composites manufacturing, structural designing, precision \nfabrication, and on-site installation services. With deep industry expertise and a proven \nnetwork, we offer the technical capability, market knowledge, and infrastructure to support \nlarge-scale, high-quality production.', '[\"images/services/Joint Venture.avif\"]', 'Joint Venture', 'joint-venture', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Joint Venture', '[\"images/services/Joint Venture.avif\"]', 'Joint Venture Opportunities', 'We invite strategic joint venture opportunities in India, partnering with organizations seeking to expand into advanced composites manufacturing, structural designing, precision fabrication, and on-site installation services. With deep industry expertise and a proven network, we offer the technical capability, market knowledge, and infrastructure to support large-scale, high-quality production. Our facilities and processes are designed for efficiency, scalability, and compliance with global standards, ensuring consistent quality and reliability. Through collaboration, we aim to combine innovation, engineering excellence, and market access to create sustainable, long-term growth. By leveraging shared resources and expertise, we can deliver advanced composite solutions that meet diverse industry demands while building a competitive advantage in the rapidly growing Indian market.', '', '', '', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(4, 'Installation', 'Professional installation services ensuring precision, quality, timely execution, and seamless integration for all composite and green energy solutions.', '[\"images/services/Installation.avif\"]', 'machine', 'installation', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Installation', '[\"images/services/Installation.avif\"]', 'Installation Services', 'Our professional installation services ensure precision, quality, and seamless integration for all composite and green energy solutions. Backed by experienced installation teams and advanced equipment, we execute projects with meticulous attention to detail, adhering to strict safety and industry standards. We specialize in on-site assembly and fitting of FRP structures, cable management systems, gratings, handrails, ladders, structural profiles, and renewable energy components. Every project is planned for maximum efficiency, minimizing downtime while ensuring optimal performance and long-term reliability. From site preparation to final commissioning, we coordinate closely with clients, contractors, and engineers to deliver on time and within budget. Our goal is to provide installations that not only meet specifications but exceed expectations in performance and durability.', '', '', '', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(5, 'Fabrication', 'We offer precision fabrication services of high-quality composite products, ensuring\r\ndurability, efficiency, and exceptional performance.', '[\"images/services/Fabrication.avif\"]', 'Fabrication', 'fabrication', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Fabrication', '[\"images/services/Fabrication.avif\"]', 'Fabrication Services', 'Our fabrication services specialize in producing precision-built composite structures that meet the most demanding industrial requirements. With advanced machinery, skilled technicians, and strict process control, we transform engineered designs into high-performance, ready-to-install products. Working with materials such as FRP, carbon fiber, and hybrid composites, we handle everything from intricate custom parts to large structural assemblies. Our capabilities include cutting, molding, pultrusion, lamination, assembly, and finishing, ensuring dimensional accuracy, mechanical strength, and long-term durability. Every component undergoes rigorous inspection and testing to meet international quality and safety standards. Whether for infrastructure, marine, industrial, or renewable energy projects, our fabrication process ensures efficiency, reliability, and consistent excellence from the first prototype to mass production.', '', '', '', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(6, 'Agency Services', 'Expert representation and management, connecting clients with the right suppliers, partners,  or solutions for seamless global operations.', '[\"images/services/Agency.avif\"]', 'agency-services', 'agency-services', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Agency Services', '[\"images/services/Agency.avif\"]', 'Agency Services', 'Our agency services provide expert representation and management, connecting clients with the right suppliers, partners, and solutions to ensure seamless global operations. Acting as a trusted extension of your business, we specialize in promoting products, negotiating partnerships, and facilitating market entry across diverse sectors. With an extensive network of reliable manufacturers, service providers, and distributors, we match client needs with the most suitable resources while ensuring quality, cost-efficiency, and timely delivery. Our services include supplier evaluation, contract management, brand representation, and on-ground coordination, enabling clients to focus on their core business while we handle the complexities of international collaboration. From sourcing to strategic alliances, we bridge connections that drive business growth and operational excellence.', '', '', '', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(7, 'Mold Making', 'Expert mould-making services in Steel, FRP, and Carbon Fiber, ensuring precision,\n                            durability, and customized solutions.', '[\"images/services/mold.png\"]', 'web, development, tech', 'mold-making', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Mold Making', '[\"images/services/mold.png\"]', 'Mould-Making Services', 'Our expert mould-making services deliver precise, high-quality moulds in steel, FRP, and carbon fiber, tailored to meet exact product specifications. Combining advanced manufacturing techniques with skilled craftsmanship, we ensure moulds that provide exceptional durability, dimensional accuracy, and consistent performance throughout their lifecycle. Our capabilities cover a wide range of mould types, from simple shapes to complex, multi-part designs, supporting applications in construction, marine, industrial, automotive, and renewable energy sectors. Every mould is engineered for efficiency, ease of use, and compatibility with the intended production process. With a strong focus on customization, quality control, and timely delivery, we provide mould solutions that enable flawless product manufacturing and long-term operational reliability.', '', '', '', '::1', 1, '2025-07-31 11:27:53', '2025-07-31 11:27:53');

-- --------------------------------------------------------

--
-- Table structure for table `service1`
--

CREATE TABLE `service1` (
  `s_id` int NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `image` text COLLATE utf8mb4_general_ci NOT NULL,
  `tag` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `service1`
--

INSERT INTO `service1` (`s_id`, `title`, `des`, `image`, `tag`, `slug`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Designing', 'Our design services offer CAD modeling, prototyping, FEA analysis, reverse engineering, optimization, structural\ndesign, validation, simulation, and drafting.', '[\"3.png\"]', 'Designing', 'Designing', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(2, 'Sourcing', 'We provide global sourcing of composite materials ensuring quality, cost-effectiveness, timely delivery, and supply reliability.', '[\"Untitled design (1).png\"]', 'Sourcing', 'sourcing', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(3, 'Joint Venture', 'We provide global sourcing of composite materials ensuring quality, cost-effectiveness, timely delivery, and supply reliability.', '[\"Manufacturing.png\"]', 'Joint Venture', 'joint-venture', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(4, 'Fabrication', 'We offer precision fabrication services of high-quality composite products, ensuring\r\ndurability, efficiency, and exceptional performance.', '[\"2.png\"]', 'machine', 'fabrication', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(5, 'Fabrication', 'We offer precision fabrication services of high-quality composite products, ensuring\r\ndurability, efficiency, and exceptional performance.', '[\"4.png\"]', 'Fabrication', 'fabrication', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(6, 'Agency Services', 'Expert representation and management, connecting clients with the right suppliers, partners,  or solutions for seamless global operations.', '[\"6.png\"]', 'Agency Services', 'fabrication', '::1', 1, '2025-07-31 11:15:23', '2025-07-31 11:15:23'),
(7, 'Product Designing and Mold Making', 'Expert mould-making services in Steel, FRP, and Carbon Fiber, ensuring precision,\n                            durability, and customized solutions.', '[\"5.png\"]', 'web, development, tech', 'web-development', '::1', 1, '2025-07-31 11:27:53', '2025-07-31 11:27:53');

-- --------------------------------------------------------

--
-- Table structure for table `store_setting`
--

CREATE TABLE `store_setting` (
  `store_id` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `tagline` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `overview` text COLLATE utf8mb4_general_ci,
  `logo1` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `logo2` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `notify_email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `career_email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_password` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_host` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_port` int DEFAULT NULL,
  `conf_secure` tinyint(1) DEFAULT '0',
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `meta_desc` text COLLATE utf8mb4_general_ci,
  `status` tinyint DEFAULT '1',
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_setting`
--

INSERT INTO `store_setting` (`store_id`, `name`, `tagline`, `overview`, `logo1`, `logo2`, `notify_email`, `career_email`, `conf_email`, `conf_password`, `conf_host`, `conf_port`, `conf_secure`, `meta_title`, `meta_desc`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, 'New Compan dfdgdfgdgddgd', 'New', 'Updated company overview.', '[\"images/logo/logo-deep-blue.png\"]', '[\"images/logo/white.png\"]', 'notify@new.com', 'careers@new.com', 'smtp@new.com', 'newpass123', 'smtp.newhost.com', 587, 1, 'Updated Meta Title', 'Updated Meta Description', 1, '::1', '2025-08-01 06:10:10', '2025-08-29 05:24:31'),
(2, 'New ', 'New', 'Updated company overview.', 'new-logo1.png', 'new-logo2.png', 'notify@new.com', 'careers@new.com', 'smtp@new.com', 'newpass123', 'smtp.newhost.com', 587, 1, 'Updated Meta Title', 'Updated Meta Description', 1, '::1', '2025-08-01 06:10:19', '2025-08-01 06:27:03');

-- --------------------------------------------------------

--
-- Table structure for table `store_setting1`
--

CREATE TABLE `store_setting1` (
  `store_id` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `tagline` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `overview` text COLLATE utf8mb4_general_ci,
  `logo1` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `logo2` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `notify_email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `career_email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_email` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_password` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_host` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `conf_port` int DEFAULT NULL,
  `conf_secure` tinyint(1) DEFAULT '0',
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `meta_desc` text COLLATE utf8mb4_general_ci,
  `status` tinyint DEFAULT '1',
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_setting1`
--

INSERT INTO `store_setting1` (`store_id`, `name`, `tagline`, `overview`, `logo1`, `logo2`, `notify_email`, `career_email`, `conf_email`, `conf_password`, `conf_host`, `conf_port`, `conf_secure`, `meta_title`, `meta_desc`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, 'New Compan dfdgdfgdgddgd', 'New', 'Updated company overview.', 'new-logo1.png', 'new-logo2.png', 'notify@new.com', 'careers@new.com', 'smtp@new.com', 'newpass123', 'smtp.newhost.com', 587, 1, 'Updated Meta Title', 'Updated Meta Description', 1, '::1', '2025-08-01 06:10:10', '2025-08-01 06:27:00'),
(2, 'New ', 'New', 'Updated company overview.', 'new-logo1.png', 'new-logo2.png', 'notify@new.com', 'careers@new.com', 'smtp@new.com', 'newpass123', 'smtp.newhost.com', 587, 1, 'Updated Meta Title', 'Updated Meta Description', 1, '::1', '2025-08-01 06:10:19', '2025-08-01 06:27:03');

-- --------------------------------------------------------

--
-- Table structure for table `sustainability`
--

CREATE TABLE `sustainability` (
  `id` int NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `icon` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` varchar(4) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sustainability`
--

INSERT INTO `sustainability` (`id`, `title`, `des`, `icon`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Energy Efficiency And Lower Carbon Footprint', '[\"Lightweight = Lower Energy in Transport And Installation – Reduces fuel consumption and emissions.\", \"Low Maintenance = Fewer Resources Used – No need for frequent painting, coating, or repairs.\", \"Longer Lifespan = Reduced Manufacturing Demand – FRP structures last 2-3 times longer than steel or concrete, reducing frequent replacements.\"]', '[\"images/icon/s2.png\"]', '::1', '1', '2025-08-30 15:12:50', '2025-08-30 15:12:50'),
(2, 'Recycling & Circular Economy', '[\"Recycled Composites – Innovations in grinding & repurposing FRP into new products (e.g., road aggregates, filler materials).\", \"Bio-Based Resins – New developments in bio-epoxy and natural fiber composites reduce reliance on petroleum-based resins.\", \"Thermoplastic FRP (TP-FRP) – Unlike traditional thermoset FRP, TP-FRP can be heated and reshaped, making it recyclable.\"]', '[\"images/icon/s1.png\"]', '::1', '1', '2025-08-30 15:13:02', '2025-08-30 15:13:02'),
(3, 'FRP in Sustainable Applications', '[\"Renewable Energy – Used in wind turbines, solar panel structures, hydro components.\", \"Eco-Friendly Infrastructure – FRP pedestrian bridges, modular housing, corrosion-free water tanks.\", \"Renewable Energy – Used in wind turbines, solar panel structures, hydro components.\"]', '[\"images/icon/s3.png\"]', '::1', '1', '2025-08-30 15:13:03', '2025-08-30 15:13:03');

-- --------------------------------------------------------

--
-- Table structure for table `team`
--

CREATE TABLE `team` (
  `t_id` int NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `post` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `twitter` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `facebook` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `linkedin` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `team`
--

INSERT INTO `team` (`t_id`, `name`, `post`, `img`, `twitter`, `facebook`, `linkedin`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Vikas Shah', 'Managing Director', '[\"images/about/about-thumb-18.png\"]', 'https://twitter.com/vikas', 'https://facebook.com/vikas', 'https://linkedin.com/in/vikas', '::1', 1, '2025-08-22 11:52:17', '2025-08-22 11:52:17'),
(2, 'Vikram Shah', 'Managing Director', '[\"images/team/anita.png\"]', 'https://twitter.com/anita', 'https://facebook.com/anita', 'https://linkedin.com/in/anita', '::1', 1, '2025-08-22 11:53:37', '2025-08-22 11:53:37'),
(3, 'Mrugesh Shah', 'Managing Director', '[\"prashant-valand.png\"]', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54'),
(4, 'Prashant Parekh', 'COO', 'prashant-valand.png', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54'),
(5, 'Dr. Chaitanya Shah', 'Composites Consultant in Processing, Machinery and Raw Materials', '[\"prashant-valand.png\"]', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54'),
(6, 'Kaushal Shah', 'Consulting Mold Designer', '[\"prashant-valand.png\"]', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54'),
(7, 'Nishiel Shetty', 'Consulting Design Architect', '[\"prashant-valand.png\"]', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54'),
(8, 'Dinesh Mehta', 'Consulting Design Engineer', '[\"prashant-valand.png\"]', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54'),
(9, 'Durga Singh Deroa', 'Consulting Structural Engineer', '[\"prashant-valand.png\"]', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54');

-- --------------------------------------------------------

--
-- Table structure for table `team1`
--

CREATE TABLE `team1` (
  `t_id` int NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `post` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `twitter` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `facebook` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `linkedin` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `team1`
--

INSERT INTO `team1` (`t_id`, `name`, `post`, `img`, `twitter`, `facebook`, `linkedin`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Vikas Shah', 'Managing Director', '[\"images/about/about-thumb-18.png\"]', 'https://twitter.com/vikas', 'https://facebook.com/vikas', 'https://linkedin.com/in/vikas', '::1', 1, '2025-08-22 11:52:17', '2025-08-22 11:52:17'),
(2, 'vinnay Verm0a', 'Marketing Head', 'images/team/anita.png', 'https://twitter.com/anita', 'https://facebook.com/anita', 'https://linkedin.com/in/anita', '::1', -1, '2025-08-22 11:53:37', '2025-08-22 11:53:37'),
(3, 'Prashant Valand', 'COO', 'prashant-valand.png', '#', '#', '#', '::1', 1, '2025-08-22 12:07:54', '2025-08-22 12:07:54');

-- --------------------------------------------------------

--
-- Table structure for table `team_form`
--

CREATE TABLE `team_form` (
  `t_id` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(15) COLLATE utf8mb4_general_ci NOT NULL,
  `resume` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `subject` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `team_form`
--

INSERT INTO `team_form` (`t_id`, `name`, `email`, `phone`, `resume`, `subject`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Jane Smith', 'janesmith@example.com', '2147483647', '/uploads/resumes/jane-smith.pdf', 'Application for Marketing Manager', '::ffff:127.0.0.1', 1, '2025-08-28 16:34:34', '2025-08-28 16:34:34'),
(8, 'Wael Nimer', 'waelnimer@outlook.com', '+971585800', '1763241627679_WaelNimer1125.pdf', '', '91.186.253.226', 1, '2025-11-16 02:50:28', '2025-11-16 02:50:28'),
(9, 'Mohd Anas', 'mohdanas3707@gmail.com', '07284066035', '1764575255758_Mohd_Anas_Resume_2025.pdf', '', '27.60.22.55', 1, '2025-12-01 13:17:35', '2025-12-01 13:17:35'),
(10, 'Sharanabasappa ', 'sharana.metri@gmail.com', '8970258217', '1764666999168_Sharan_M_-_Resume__1_.docx', 'Hello Sir/ Madam,\r\n\r\nI\'m having experience of 10+ years in composite industries and overall experience is 13+ years experience.\r\n\r\nHere with attached resume for your reference & consideration.', '106.192.228.239', 1, '2025-12-02 14:46:39', '2025-12-02 14:46:39'),
(11, 'Cristin George', 'i.cristingeorge@gmail.com', '7507334324', '1764753116984_CV-CRISTIN_GEORGE.pdf', '\r\n\r\n\r\n', '5.246.20.174', 1, '2025-12-03 14:41:58', '2025-12-03 14:41:58'),
(12, 'Rangilal Kushwaha ', 'rangilalkushwaha@gmail.com', '8962672579', '1764760473002_RK_CV_P_PD.pdf', 'Dear Sir / Ma\'am,\r\nPlease find the attachment of documents file in my CV\r\n\r\nLead in Operation & New product Development and Quality Department.\r\nTotal 8+ year Experience in Multiple manufacturing industry.\r\n\r\n1. Current CTC- 8.4L\r\n2. Expected CTC- 10 L\r\n3. Notice Period - 1 Month \r\n4. Reporting to - Plant Head ', '1.38.93.120', 1, '2025-12-03 16:44:37', '2025-12-03 16:44:37'),
(13, 'Nishith Mehta', 'nishithmehta009@gmail.com', '6353454568', '1765654215576_NISHITH_NAUKRI_RESUME-compressed.pdf', 'Hi sir, my self Nishith Mehta. \r\nCurrently working with Reliance Composite Solutions - Vadodara. ', '49.34.127.255', 1, '2025-12-14 01:00:15', '2025-12-14 01:00:15'),
(14, 'Vijay Carpenter ', 'vijaycarpenter15@gmail.com', '7069140411', '1767149491652_Vijay_Carpenter_Manufacturing_10_Years.pdf', 'Dear Sir/Madam, \r\n\r\nMy name is Vijay Carpenter and I am working as Assistant Production Manager with Adani Wind blade manufacturing plant. My overall experience is more than 10 years in different manufacturing industries. I am looking for more challenging job that suits my skills and ability to grow further. I am quick learner and ready to take new challenges to perform better.\r\nIf you have any vacancy available please let me know.', '42.104.235.19', 1, '2025-12-31 08:21:31', '2025-12-31 08:21:31'),
(15, 'Ved Gijare', 'vedgijare1910@gmail.com', '9665041302', '1767161953125_Ved.Gijare_resume.pdf', 'My name is Ved Gijare, a final-year mechanical engineering student at VIT, Vellore. \r\nI am looking for an internship for the role of R&D or Design/FEA engineer for composite materials. I have a few relevant projects in the field of composite materials, evident from my resume and I am looking forward to hearing back from you regarding this.\r\nThank you.', '110.227.7.235', 1, '2025-12-31 11:49:16', '2025-12-31 11:49:16'),
(16, 'Vijay Maratha', 'mahadikvijay612@gmail.com', '9638613365', '1770179582729_2026-01-01_11-08-12.pdf', 'My name is Vijay Mahadik I have posted this post for retirement vacancy I have more than 12 years of experience I am a machine operator like पुल्ट्रूज़न रीबार मशीन ऑपरेटर (FRP, GFRP) ', '42.106.34.229', 1, '2026-02-04 10:03:03', '2026-02-04 10:03:03');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `testimonial_id` int NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `post` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `image` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`testimonial_id`, `title`, `post`, `des`, `image`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, 'Manish Patel', 'Design Engineer', 'Working with CREO Composites on our cable tray management system was remarkable. Their technical expertise in FRP solutions and commitment to sustainability aligns perfectly with our green building initiatives. Highly recommended for any composite requirements.', '[\"images/user/user-thumb-02.png\"]', 1, '::1', '2025-07-28 17:53:48', '2000-01-27 00:00:00'),
(2, 'Rahul Yadav', 'Operations Head', 'CREO\'s FRP handrail and fencing solutions have transformed our facility\'s safety standards.The non-conductive properties and weather resistance make them ideal for our marineapplications. Their team\'s expertise and timely delivery were exceptional.', '[\"images/user/user-thumb-01.png\"]', 1, '::1', '2025-07-28 17:53:50', '2000-01-27 00:00:00'),
(3, 'Rohan Patel', 'Project Manager', 'CREO Composites delivered exceptional FRP grating solutions for our industrial facility. Their lightweight yet durable products exceeded our expectations, and the installation was seamless. The corrosion resistance has saved us significant maintenance costs.', '[\"images/user/user-thumb-03.png\"]', 1, '::1', '2025-07-28 17:53:51', '2000-01-27 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int NOT NULL,
  `username` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL DEFAULT '1',
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `username`, `password`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(16, 'creomain', '$2b$10$vbbudhQ6vowjQr3rOKeNA.FJS9EXQeyHaa5OM1OYoRr0.dlMqw6hm', 0, '::1', '2025-07-29 10:51:06', '2025-07-29 10:51:06'),
(17, 'creocomposites', '$2b$10$M9.YyPbA.1h6iPxiXxq7jOQZbN7ET9pEvAGB0GtDiFmPgGFnWJjTe', 1, '::1', '2025-07-29 10:51:06', '2025-07-29 10:51:06');

-- --------------------------------------------------------

--
-- Table structure for table `verticles`
--

CREATE TABLE `verticles` (
  `v_id` int NOT NULL,
  `v_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `v_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `v_slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `v_image` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `verticles`
--

INSERT INTO `verticles` (`v_id`, `v_title`, `v_des`, `v_slug`, `v_image`, `status`, `ip`, `updated_at`, `created_at`) VALUES
(1, 'Grating', 'FRP handrails, designed for safety, feature lightweight, durable, corrosion resistance, and\n                          non-conductivity for varied applications.', 'grating', '[\"frist.png\"]', 1, '::1', '2025-07-28 17:46:20', '2025-07-28 17:46:20'),
(2, 'Handrail', ' FRP handrails, designed for safety, feature lightweight, durable, corrosion resistance, and\n                          non-conductivity for varied applications.', 'manufacturing', '[\"4.png\"]', 1, '::1', '2025-07-28 17:46:23', '2025-07-28 17:46:23'),
(3, 'Fencing', 'FRP fencing blends strength, weatherproofing, and non-conductivity for secure,maintenance-free boundary solutions in demanding environments.', 'fencing', '[\"2.png\"]', 1, '::1', '2025-07-28 17:46:23', '2025-07-28 17:46:23'),
(4, 'Structural', ' FRP pultruded sections deliver high strength, corrosion resistance, and dimensional stability for advanced industrial and architectural applications.', 'structural', '[\"5.png\"]', 1, '::1', '2025-07-28 17:46:23', '2025-07-28 17:46:23');

-- --------------------------------------------------------

--
-- Table structure for table `web_about`
--

CREATE TABLE `web_about` (
  `id` int NOT NULL,
  `cover_img` text COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `about_tile` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `a_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `a_img` text COLLATE utf8mb4_general_ci NOT NULL,
  `mv_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `mission_image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `vision_image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `mission_dimension` text COLLATE utf8mb4_general_ci NOT NULL,
  `vision_dimension` text COLLATE utf8mb4_general_ci NOT NULL,
  `team_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime(4) NOT NULL DEFAULT CURRENT_TIMESTAMP(4),
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_about`
--

INSERT INTO `web_about` (`id`, `cover_img`, `breadcrumb`, `about_tile`, `a_des`, `a_img`, `mv_title`, `mission_image`, `vision_image`, `mission_dimension`, `vision_dimension`, `team_title`, `meta_title`, `meta_des`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, '[\"images/about/about.png\"]', 'About Us', 'Company Introduction', 'CREO Composites, we are dedicated to Creating Sustainable Opportunities through advanced composite solutions. With over 10 years of expertise, we specialize in Fiber Reinforced Polymer (FRP) and Carbon Fiber products, delivering exceptional performance across diverse sectors. Our comprehensive services include designing, manufacturing, sourcing, fabrication, and installation for a wide range of applications.\n\nWe empower industries such as Building and Infrastructure, Roads, Power, Cooling Towers, Architecture, Railways, Aerospace, Marine, Solar, Manufacturing Industries, and Automobile with high-quality, durable, and eco-friendly composite materials. By pushing the boundaries of engineered composites, CREO Composites is driving innovation while ensuring sustainability and longevity for modern engineering challenges.\n\nLet\'s build the future together with solutions that last!', '[\"images/about/aboutus.jpg\"]', 'OUR MISSION & VISION', '[\"images/about/about-thumb-18.png\"]', '[\"images/about/about-thumb-19.png\"]', 'CREO Composites, our mission is to Create Sustainable Opportunities by delivering innovative, high-performance composite solutions that enhance durability and efficiency across diverse industries.', 'CREO Composites, our vision is to lead the global shift toward sustainable composite solutions that transform industries and enhance human life. Through innovation in sectors like Infrastructure, Aerospace, Power, and Manufacturing, we aim to drive progress, efficiency, and environmental responsibility, shaping a more resilient and sustainable future for all.', 'The Best Industry Expert', 'Updated Meta Title', 'Updated meta description content.', '::1', 1, '2025-08-22 09:58:59.5484', '2025-08-22 09:58:59');

-- --------------------------------------------------------

--
-- Table structure for table `web_application`
--

CREATE TABLE `web_application` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `application_title` varchar(300) COLLATE utf8mb4_general_ci NOT NULL,
  `application_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `table_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_application`
--

INSERT INTO `web_application` (`id`, `cover_img`, `breadcrumb`, `application_title`, `application_des`, `table_title`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/bg/application.png\"]', 'Applications', 'FRP Composites Applications Across Industries', 'In construction and road projects, FRP offers a strong and sustainable alternative to steel with re-bars, beams, gratings, and other structural elements known for their high mechanical strength.', 'FRP Industry Applications Table with Manufacturing Process', 'FRP in Construction - Creo Composites', 'Explore the wide range of FRP applications in construction, chemical, and automotive industries.', 1, '::1', '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `web_contact`
--

CREATE TABLE `web_contact` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `location_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `opening_title` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `email_title` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `call_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `map` text COLLATE utf8mb4_general_ci,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint(1) DEFAULT '1',
  `ip` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_contact`
--

INSERT INTO `web_contact` (`id`, `cover_img`, `breadcrumb`, `location_title`, `opening_title`, `email_title`, `call_title`, `map`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/bg/contact.png\"]', 'Contact Us', 'Our Location', 'Opening Hour', 'Email', 'Call Us', ' <iframe src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8503.53300220558!2d72.82810141516516!3d19.08045057820167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c992cd5915a1%3A0x9635066d5231332e!2sSangeeta%20Apartment!5e1!3m2!1sen!2sin!4v1755668354352!5m2!1sen!2sin\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\"></iframe>', 'Contact Us Company', 'Reach out to our Pune office for inquiries and collaborations.', 1, '::1', '2025-09-01 06:28:29', '2025-09-01 06:39:39');

-- --------------------------------------------------------

--
-- Table structure for table `web_footer`
--

CREATE TABLE `web_footer` (
  `id` int NOT NULL,
  `footer_logo` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `footer_description` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint(1) DEFAULT '1',
  `ip` varchar(30) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_footer`
--

INSERT INTO `web_footer` (`id`, `footer_logo`, `footer_description`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/logo/logo-deep-blue.png\"]', 'At CREO Composites, we are committed to creating sustainable opportunities by developing advanced composite solutions. Through innovation, reliability, and responsibility, we deliver materials that empower industries and communities while shaping a stronger, smarter, and greener future for generations ahead.', 1, '::1', '2025-07-29 07:26:39', '2025-09-02 11:36:24'),
(2, 'uploads/logo/footer_logo.png', 'Empowering businesses with innovative digital solutions for a better future.', -1, '::1', '2025-07-29 07:27:51', '2025-07-29 07:28:18');

-- --------------------------------------------------------

--
-- Table structure for table `web_frp`
--

CREATE TABLE `web_frp` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `frp_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `frp_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `table_title` varchar(500) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_frp`
--

INSERT INTO `web_frp` (`id`, `cover_img`, `breadcrumb`, `frp_title`, `frp_des`, `table_title`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/bg/frpbanner.png\"]', 'FRP', 'Why FRP?', 'FRP (Fiber Reinforced Polymer) is a game-changer in modern engineering and construction due to its unique combination of strength, durability, and lightweight properties.', 'General Queries', 'FAQs - Creo', 'Find answers to frequently asked questions about our services, products, and support.', 1, '::1', '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `web_home`
--

CREATE TABLE `web_home` (
  `home_id` int NOT NULL,
  `home_video` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `mv_image` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `history_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `history_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `mission_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `mission_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `vision_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `vision_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `Verticles_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `Verticles_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `Verticles_status` tinyint NOT NULL,
  `frp_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `frp_video` text COLLATE utf8mb4_general_ci NOT NULL,
  `frp_image` text COLLATE utf8mb4_general_ci NOT NULL,
  `frp_status` tinyint NOT NULL,
  `service_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `service_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `service_status` tinyint NOT NULL,
  `application_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `application_status` tinyint NOT NULL,
  `testimonials_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `testimonials_status` tinyint NOT NULL,
  `partners_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `partners_status` tinyint NOT NULL,
  `blog_title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(40) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_home`
--

INSERT INTO `web_home` (`home_id`, `home_video`, `mv_image`, `title`, `history_title`, `history_des`, `mission_title`, `mission_des`, `vision_title`, `vision_des`, `Verticles_title`, `Verticles_des`, `Verticles_status`, `frp_title`, `frp_video`, `frp_image`, `frp_status`, `service_title`, `service_des`, `service_status`, `application_title`, `application_status`, `testimonials_title`, `testimonials_status`, `partners_title`, `partners_status`, `blog_title`, `meta_title`, `meta_des`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, '[\"Creo.mp4\"]', '[\"images/about/about-thumb-03.png?width=720&height=500&x=0&y=0\"]', 'CREO Composites', 'Our History', 'CREO Composites, we are dedicated to Creating Sustainable Opportunities through advanced composite solutions. With over 10 years of expertise, we specialize in Fiber Reinforced Polymer (FRP) and Carbon Fiber products, delivering exceptional performance across diverse sectors.', 'Our Mission', 'CREO Composites, our mission is to Create Sustainable Opportunities by delivering innovative, high-performance composite solutions that enhance durability and efficiency across diverse industries.', 'Our Vision', 'CREO Composites, our vision is to lead the global shift toward sustainable composite solutions that transform industries and enhance human life. Through innovation in sectors like Infrastructure, Aerospace, Power, and Manufacturing, we aim to drive progress, efficiency, and environmental responsibility, shaping a more resilient and sustainable future for all.', 'Our Verticles', 'Explore our range of superior FRP products designed to meet diverse industrial requirements. From custom fabrication to specialized applications, we offer top-notch solutions that enhance efficiency and durability.', 1, 'FRP is a game-changer in modern engineering and construction', '[]', '[]', 1, 'Our Services', 'Our integrated service approach ensures that every project benefits from our technical expertise, global network, and commitment to quality. Whether you are entering new markets, streamlining production, or delivering large-scale composite projects, we work alongside you from concept to completion — delivering value that lasts.', 1, 'Applications We Serve', 1, 'Client Testimonials', 1, 'SERVING INDUSTRY LEADERS', 1, 'Latest Blog Posts', 'home', 'home', '152.58.62.241', 1, '2025-07-28 17:20:58', '2025-07-28 17:20:58'),
(2, '', '', 'Welcome to Our Company', 'Our Journey', 'We started with a vision to innovate and serve.', 'Our Mission', 'To deliver high-quality solutions to our clients.', 'Our Vision', 'To be a global leader in our domain.', 'Our Verticals', 'We operate across multiple industries and sectors.', 1, 'Featured Resource Platform', 'https://example.com/video.mp4', 'frp-image.jpg', 1, '', '', 1, 'Applications We Serve', 1, 'Client Testimonials', 1, 'Our Partners', 1, 'Latest Blog Posts', '', '', '::1', -1, '2025-07-28 17:21:14', '2025-07-28 17:21:14'),
(3, '', '', 'Main Title', 'History', 'Our story started in 1990...', 'Our Mission', 'To deliver quality...', 'Vision Ahead', 'Where we\'re headed...', 'Business Verticals', 'We serve multiple domains...', 1, 'FRP Section', 'https://example.com/video.mp4', 'frp-img.jpg', 1, 'Our Services title', '', 1, 'Applications', 1, 'What Clients Say', 1, 'Partners', 1, 'Latest Blog', '', '', '::1', -1, '2025-07-28 17:37:00', '2025-07-28 17:37:00');

-- --------------------------------------------------------

--
-- Table structure for table `web_partner`
--

CREATE TABLE `web_partner` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `partner_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `partner_des` text COLLATE utf8mb4_general_ci,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci,
  `whywork_partner` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `status` tinyint(1) DEFAULT '1',
  `ip` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_partner`
--

INSERT INTO `web_partner` (`id`, `cover_img`, `breadcrumb`, `partner_title`, `partner_des`, `meta_title`, `meta_des`, `whywork_partner`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/bg/partner.png?width=1931&height=1238&x=1673&y=0\"]', 'Partner With Us', 'Find the Right Partnership Opportunity for Your Business', 'Creo Composites, we understand that strong partnerships create stronger outcomes. We collaborate with businesses across industries—automotive, aerospace, marine, and beyond—to deliver innovative composite solutions that add real value.', 'Web Partner - Creo Composites', 'Meet our trusted global partners who help us deliver advanced FRP technology worldwide.', 'Why Partner With Us?', 1, '103.124.205.101', '2025-09-01 04:33:09', '2025-09-08 09:39:57');

-- --------------------------------------------------------

--
-- Table structure for table `web_service`
--

CREATE TABLE `web_service` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `service_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `service_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `table_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_service`
--

INSERT INTO `web_service` (`id`, `cover_img`, `breadcrumb`, `service_title`, `service_des`, `table_title`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/services/service.png\"]', 'Services', 'Our Services', 'CREO Composites, we specialize in Sourcing, Designing, Fabrication, Installation, Mold Making and Agency Services, delivering cutting-edge composite solutions in India and abroad. Committed to our mission of Creating Sustainable Opportunities, we provide high- performance Fiber and allied products that enhance durability and efficiency across industries. Through innovation and precision, we ensure seamless project execution, from designing and procurement to installation, fostering long-term value and sustainability for our clients worldwide.', '', 'Custom FRP Services | Company Name', 'Discover our custom FRP services designed for durability, strength, and cost-efficiency.', 1, '::1', '2025-08-30 12:24:01', '2025-08-30 12:24:01');

-- --------------------------------------------------------

--
-- Table structure for table `web_slider`
--

CREATE TABLE `web_slider` (
  `slider_id` int NOT NULL,
  `slider_title` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `slug` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `slider_description` text COLLATE utf8mb4_general_ci NOT NULL,
  `slider_image` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_slider`
--

INSERT INTO `web_slider` (`slider_id`, `slider_title`, `slug`, `slider_description`, `slider_image`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, ' Empowering with FRP & Carbon Fiber', 'welcome-banner', 'This is the main welcome slider', '[\"banner-bg-05.png\"]', '::1', 1, '2025-07-29 11:58:27', '2025-07-29 11:58:27'),
(2, 'Innovating Composites for a Greener Future', 'welcome-banner', 'This is the main welcome slider', '[\"banner-bg-16.png\"]', '::1', 1, '2025-07-29 11:59:03', '2025-07-29 11:59:03'),
(3, 'New Slider Title', 'new-slider', 'Updated description for the slider', '[\"banner-bg-16.png\"]', '::1', -1, '2025-07-29 11:59:22', '2025-07-29 11:59:22');

-- --------------------------------------------------------

--
-- Table structure for table `web_sustainability`
--

CREATE TABLE `web_sustainability` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `sustainability_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `sustainability_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `sustainability_lastdes` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_sustainability`
--

INSERT INTO `web_sustainability` (`id`, `cover_img`, `breadcrumb`, `sustainability_title`, `sustainability_des`, `sustainability_lastdes`, `status`, `ip`, `updated_at`, `created_at`, `meta_title`, `meta_des`) VALUES
(1, '[\"images/bg/sustainability.png\"]', 'Sustainability', 'Building a Sustainable Future', 'Unlike steel, concrete, and wood, which often harm the environment, Fiber Reinforced Polymer (FRP) is a cleaner, greener material that supports sustainable development.Steel, concrete, and wood leave a heavy environmental footprint. FRP, on the other hand, delivers strength and durability while reducing ecological impact.', 'FRP is a Future-Proof Green Material While recycling challenges remain, ongoing innovations in bio-based resins and recyclable composites make FRP an increasingly sustainable choice. Its long life, low maintenance, and reduced environmental impact make it a smart alternative for industries moving towards green solutions.', 1, '::1', '2025-08-30 14:57:26', '2025-08-30 14:57:26', 'Sustainability', 'Discover sustainable practices and eco-friendly solutions to reduce environmental impact and promote a greener future.');

-- --------------------------------------------------------

--
-- Table structure for table `web_team`
--

CREATE TABLE `web_team` (
  `id` int NOT NULL,
  `cover_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `team_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `team_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `whywork_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` varchar(4) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_team`
--

INSERT INTO `web_team` (`id`, `cover_img`, `breadcrumb`, `team_title`, `team_des`, `whywork_title`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/bg/jointeam.png\"]', 'Our Team', 'Discover Career Opportunities That Shape the Future', 'At Creo Composites, we don’t just build advanced materials—we build careers. We’re looking for ambitious and creative individuals who are ready to take on challenges, push boundaries, and grow with us. When you join our team, you’ll be part of a culture that values innovation, learning, and collaboration.', 'Why Work With Us?', 'Creo Composites - Our Team', 'Discover the dedicated team of experts behind Creo Composites, driving innovation and excellence.', '1', '::1', '2025-08-30 16:53:24', '2025-08-30 11:23:24'),
(2, 'team-cover.png', 'Our Team', 'Meet Our Leaders', 'Our expert team drives success through innovation and dedication.', 'Why Work With Us', 'Creo Composites - Team', 'Discover the dedicated experts behind Creo Composites.', '1', '::1', '2025-08-30 17:02:47', '2025-08-30 11:32:47');

-- --------------------------------------------------------

--
-- Table structure for table `web_verticals`
--

CREATE TABLE `web_verticals` (
  `id` int NOT NULL,
  `name` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `logo` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `short_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `sort_order` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `banner_image` text COLLATE utf8mb4_general_ci NOT NULL,
  `breadcrumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `detail_img` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `detail_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `detail_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `offerings_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `offerings_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `Application` text COLLATE utf8mb4_general_ci NOT NULL,
  `why_vertical` text COLLATE utf8mb4_general_ci NOT NULL,
  `brochure` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `getintouch_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_verticals`
--

INSERT INTO `web_verticals` (`id`, `name`, `logo`, `short_des`, `sort_order`, `slug`, `banner_image`, `breadcrumb`, `detail_img`, `detail_title`, `detail_des`, `offerings_title`, `offerings_des`, `Application`, `why_vertical`, `brochure`, `image`, `getintouch_des`, `status`, `ip`, `meta_title`, `meta_des`, `created_at`, `updated_at`) VALUES
(1, 'GRATING', '[\"brand-images/01.png\"]', 'CREO Composites, our proprietary EDGE GRATE brand delivers high-performance FRP (Fiber Reinforced\nPolymer) gratings designed for the most demanding industrial environments.', '1', 'grating', '[\"images/bg/breadcrumb-bg-01.png\"]', 'Home > Verticals > Manufacturing', '[\"images/services/frist.png?width=636&height=408&x=0&y=2\"]', ' Strength Underfoot. Safety in Every Step.\n', 'At CREO Composites, our proprietary EDGE GRATE brand delivers high-performance FRP (Fiber ReinforcedPolymer) gratings designed for the most demanding industrial environments. Engineered in collaboration with toptier manufacturers, our gratings offer exceptional strength, corrosion resistance, and long-term durability, all whilemeeting international standards such as ASTM D 2583 and BS EN 124:2015.', '[\"Molded & Pultruded FRP Gratings\", \"Specialty Resins\", \"Complete Accessory Range\"]', '[\"Available in multiple sizes, colors, checkered, fire retardant and load-bearing thicknesses to suit every application.\", \"Choose from Orthophthalic, Isophthalic, Vinyl Ester, and Phenolic resins tailored for environments with chemical exposure, marine conditions, or fire safety requirements.\"]', '[\"Chemical & Petrochemical Plants\", \"Wastewater Treatment Facilities\", \"Power Plants & Energy Units\", \"Marine & Offshore Platforms\", \"Pharmaceutical & Food Processing Units\", \"General Manufacturing & Assembly Areas\", \"Bridges, Tunnels & Public Walkways\"]', '[\"Lightweight yet extremely strong\", \"Rust-proof and anti-slip\", \"Low maintenance with long service life\", \"Flame-retardant and non-conductive options available\", \"Fast installation with modular system\"]', '[\"pdf/Grate.pdf\"]', '[\"images/services/frist.png\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 1, '103.124.205.101', 'Manufacturing Vertical - Digital Solutions', 'Explore our innovative solutions for the manufacturing industry. Boost efficiency, automation, and growth with our services.', '2025-07-30 11:21:17', '2025-07-30 11:21:17'),
(2, 'HANDRAIL\n', '[\"brand-images/02.png\"]', 'FRP handrails, designed for safety, feature lightweight, durable, corrosion resistance, and\n                          non-conductivity for varied applications.', '2', 'handrail', '[\"images/bg/line.png\"]', '', '[\"images/services/4.png\"]', 'Engineered Alternatives to Steel, Built for the Future\n', 'EDGE LINE by CREO Composites stands for precision-crafted FRP (Fiber Reinforced Polymer) handrail\nsystems, designed to meet the rigorous demands of industrial safety and architectural aesthetics. Built in\ncollaboration with trusted global manufacturers, EDGE LINE handrails combine lightweight durability,\ncorrosion resistance, and custom design flexibility.\n', '[\"Custom Profiles\", \"Bespoke Design Solutions\",\"Resin Versatility\",\"Complete Installation Kit\"]', '[\"Available in square, round, and custom-engineered shapes to suit varied layouts and aesthetics.\",\"Designed to comply with site-specific safety regulations, ergonomic needs, and architectural codes\",\"From orthophthalic for standard use to phenolic for high fire-resistance and chemical protection\"]', '[\"Water & Wastewater Treatment Plants\", \"Petrochemical & Oil Refineries\", \"Power Generation & Utility Facilities\", \"Marine Platforms & Offshore Structures\", \"Commercial & Public Architecture\"]', '[\"Non-corrosive and weatherproof\", \"Lightweight for easy transport and installation\", \"Non-conductive for electrical safety\", \"Maintenance-free with long service life\", \"UV-resistant and available in vibrant colors\"]', '[\"pdf/lINE.pdf\"]', '[\"images/services/4.png\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 1, '::1', '', '', '2025-07-30 11:21:35', '2025-07-30 11:21:35'),
(3, 'FENCING', '[\"brand-images/03.png\"]', 'FRP fencing blends strength, weatherproofing, and non-conductivity for secure,                           maintenance-free boundary solutions in demanding environments.', '3', 'fencing', '[\"images/bg/guard.png\"]', '', '[\"images/services/2.png\"]', 'Smart Perimeter Protection for Demanding Environments', 'EDGE GUARD by CREO Composites is our advanced line of FRP (Fiber Reinforced Polymer) fencing systems—engineered to deliver secure, lightweight, and long-lasting perimeter solutions. Built in collaboration with top manufacturing partners, EDGE GUARD fences are ideal for corrosive, high-risk, and remote installations where zero-maintenance and non-conductivity matter most.', '[\"Configurable Systems\", \"Pipe Profiles\", \"Resin Options\"]', ' [\"Choose from panel-type, post-and-rail, or high-security fencing based on site demands.\", \"Available in square, round, or custom-profiled pipes for structural and design flexibility.\", \"Engineered using UV-resistant, chemical-proof, or fire-retardant resins to suit application-critical needs.\"]', '[\"Industrial & Chemical Facilities\", \"Wastewater & Water Treatment Plants\", \"Port & Marine Installations\", \"Highways & Roadside Infrastructure\", \"Railway Corridors & Substations\", \"Secure Zones & Restricted Access Sites\"]', '[\"100% corrosion-proof for long life\", \"Non-metallic, non-conductive & fire-safe\", \"Lightweight yet structurally robust\", \"No painting or rust treatment required\", \"Quick installation with modular kits\"]', '[\"pdf/Guard.pdf\"]', '[\"images/services/2.png\"]', 'Get in touch with CREO Composites for custom FRP fencing layouts, technical consultation, and\ninstallation-ready solutions.', 1, '::1', '', '', '2025-07-30 11:21:59', '2025-07-30 11:21:59'),
(4, 'DRAINAGE', '[\"brand-images/05.png\"]', ' FRP drainage solutions offer corrosion resistance, high load-bearing strength, and theft-proof design for efficient, low-maintenance water management in harsh environments.', '4', 'drainage', '[\"images/bg/drain.png\"]', '', '[\"images/services/drainage.png\"]', 'Durable. Safe. Built to Withstand the Elements.', 'DRAIN EDGE by CREO Composites offers next-generation FRP (Fiber Reinforced Polymer) drainage solutions—including manhole covers, gully gratings, and channel drains—engineered to endure the toughest urban and industrial environments. Designed in compliance with BS EN 124:2015, DRAIN EDGE products deliver unmatched corrosion resistance, impact strength, and theft prevention.', '[\"Load-Class Engineered Designs\", \"Resin Versatility\", \"Modular & Lockable Systems\"]', '[\"Lightweight yet robust, DRAIN EDGE products are custom-designed to meet site-specific load classes and installation conditions—from pedestrian walkways to heavy vehicular zones.\", \"Options include chemical-resistant, fire-retardant, and marine-grade formulations, ideal for harsh weather and corrosive environments.\", \"Wide range of sizes, shapes, and locking mechanisms to ensure security, functionality, and fast installation.\"]', '[\"Urban Stormwater Management\", \"Industrial Drainage Systems\", \"Highway & Road Infrastructure\", \"Port Terminals & Harbors\", \"Airport Aprons & Taxiways\", \"Water & Wastewater Treatment Plants\"]', ' [\"Non-corrosive & non-reactive in aggressive environments\", \"Zero theft value – no resale value like metal\", \"High load-bearing capacity\", \"Maintenance-free with long service life\", \"Fast installation with modular options\"]', '[\"pdf/Drain.pdf\"]', '[\"images/services/drainage.png\"]', 'Reach out to CREO Composites for expert consultation, load-based recommendations, and design support.', 1, '::1', '', '', '2025-08-01 12:04:18', '2025-08-01 12:04:18'),
(5, 'DESIGN STUDIO', '[\"brand-images/07.png\"]', 'Edge Studio is the innovation-focused, high-performance engineering division under CREO, built for clients\nwho demand more than off-the-shelf composite solutions.', '5', 'design-studio', '[\"images/bg/studio.png\"]', '', '[\"images/services/design.png\"]', 'Precision. Innovation. Exclusivity.', 'Edge Studio is the innovation-focused, high-performance engineering division under CREO, built for clients\nwho demand more than off-the-shelf composite solutions. We specialize in tailor-made composite\nengineering—designed from concept to execution, strictly as per client-specific requirements. Every project\nis approached with deep technical rigor, strategic confidentiality, and a philosophy rooted in innovation.\nAt Edge Studio, we believe that excellence lies in engineering-first thinking.', '[\"Design & Engineering\", \"FEA & Simulation\", \"Prototyping\", \"Testing & Compliance\"]', '[ \"From blank sheet to virtual validation, our expert CAD and conceptual design teams bring your ideas into engineered reality. We work closely with your functional, aesthetic, and environmental requirements to craft viable concepts tailored for manufacturability, performance, and compliance\", \"We deploy advanced Finite Element Analysis (FEA) and multiphysics simulation to predict structural behavior under real-world loads, temperature, and stress. This phase enables optimized weight-to-strength ratios, material savings, and design safety—especially in demanding applications like infrastructure, mobility, and energy.\", \"Edge Studio prototypes are not just visual models—they\'re built for validation. Whether for form, fit, or function, our low-volume prototypes are production-intent and ready for mechanical testing. We also support pilot-batch production, enabling fast-track approvals for critical timelines\", \"We facilitate in-house and accredited third-party testing aligned with BIS, ASTM, and ISO standards. From tensile strength to UV resistance, chemical durability to fire retardancy—every product is qualified against client-specific benchmarks. Our robust documentation ensures seamless certification or client audit processes.\" ]', '[\"Infrastructure & Urban Planning\", \"Water & Utility Management\", \"Automotive & Mobility\", \"Energy & Renewables\", \"Defense & Security\"]', '[\"Tailor-made solutions for complex problems\", \"Design-led approach backed by CREO’s manufacturing depth\", \"Fast development cycles without compromising reliability\", \"Trusted by OEMs and infrastructure leaders across sectors\", \"Single-point responsibility from concept to supply\"]', '[\"pdf/Studio.pdf\"]', '[\"images/services/design.png\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 1, '::1', '', '', '2025-07-30 11:22:12', '2025-07-30 11:22:12'),
(6, 'CABLETRAY  SYSTEM', '[\"brand-images/06.png\"]', 'FRP cable tray system offers lightweight, non-metallic, fire-retardant routing with trefoil support for seamless cable management.', '6', 'cabletray-management-system', '[\"images/bg/tray.png\"]', '', '[\"images/services/1.png\"]', 'Smart Cable Management, Built to Withstand the Elements', 'EDGE TRAY by CREO Composites represents our advanced line of FRP (Fiber Reinforced Polymer) cable tray systems, developed in close collaboration with trusted manufacturers. Designed for modern industrial demands, our trays offer exceptional corrosion resistance, high strength-to-weight ratio, and fire-retardant properties—making them ideal for harsh or mission-critical environments', '[\"Custom Cable Tray Design\", \"Resin Flexibility\", \"Complete System Kits\"]', '[\"Fully modular systems designed to handle site-specific loads, spanning, and environmental stress conditions.\", \"We offer trays manufactured using orthophthalic, vinyl ester, or phenolic resins to match fire, chemical, or outdoor exposure requirements.\", \"Fittings & connectors\"]', '[\"Power Plants & Substations\", \"Chemical & Petrochemical Plants\", \"Marine & Offshore Platforms\", \"Commercial & Industrial Buildings\", \"Data Centers & Communication Hubs\"]', '[\"Rust-proof and corrosion-resistant\", \"Non-conductive and fire-safe\", \"Lightweight, reducing structural load\", \"Customizable bends, joints, and heights\", \"Easy to install, even in confined or corrosive zones\"]', '[\"pdf/tray.pdf\"]', '[\"images/services/1.png\"]', 'Let the CREO Composites team support you with expert design, material selection and devlopment solutions in cable tray system', 1, '::1', '', '', '2025-08-01 12:04:19', '2025-08-01 12:04:19'),
(7, 'STRUCTURAL', '[\"brand-images/04.png\"]', 'FRP pultruded sections deliver high strength, corrosion resistance, and dimensional stability for advanced industrial and architectural applications.', '7', 'structural', '[\"images/bg/pro.png\"]', '', '[\"images/services/5.png\"]', 'Engineered Alternatives to Steel, Built for the Future', 'EDGE PRO by CREO Composites is our specialized service for sourcing and designing FRP (Fiber\nReinforced Polymer) structural profiles—a high-performance substitute for steel, aluminum, and wood in\naggressive environments. With decades of industry insight and a strong global supplier network, we deliver\nprecision-engineered profiles that combine strength, durability, and corrosion resistance across diverse\napplications.\n', ' [\"Profile Design & Resin Consultation\", \"Access to High-Performance Formulations\",\"Structural Integration Support\"]', '[\"Tailored solutions based on load requirements, resin selection (isophthalic, vinyl ester, phenolic), and custom geometries for optimal performance.\", \"Resins engineered for UV stability, chemical resistance, and fire retardancy, depending on end-use conditions.\", \"We assist in integrating FRP profiles into marine, industrial, and infrastructure frameworks—offering technical guidance and compliance checks.\"]', '[\"Infrastructure & Civil Engineering\", \"Power Generation & Substations\", \"Petrochemical & Process Plants\", \"Marine & Offshore Platforms\", \"Manufacturing & Assembly Units\", \"Green Buildings & Smart Construction\"]', ' [\"Lightweight and easy to handle\", \"Rust-proof, rot-proof, and electrically non-conductive\", \"High strength-to-weight ratio\", \"Compatible with custom fabrication and modular builds\", \"Reduced lifecycle costs compared to metal\"]', '[\"pdf/Pro.pdf\"]', '[\"images/services/5.png\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 1, '::1', '', '', '2025-08-01 12:04:20', '2025-08-01 12:04:20'),
(8, 'LADDERS', '[\"brand-images/08.png\"]', 'FRP ladders offer a safe, lightweight, and non-conductive alternative for reliable vertical  access in various industries.', '8', 'ladders', '[\"images/bg/safe.png\"]', '', '[\"images/services/3.png\"]', 'Engineered for Safety. Designed for Demanding Environments.', 'SAFE EDGE by CREO Composites delivers high-performance FRP (Fiber Reinforced Polymer) ladders engineered for industrial, commercial, and infrastructure applications. Built to outperform traditional metal ladders, these systems offer superior corrosion resistance, non-conductivity, and exceptional durability— making them ideal for', '[\"Versatile Configurations\", \"Non-Conductive & Lightweight\", \"Resin Customization\"]', '[\"Choose from fixed vertical ladders, caged ladders, portable ladders, and industrial stair ladders to meet specific access needs.\", \"Built with electrical safety in mind—SAFE EDGE ladders are non-conductive, lightweight, and easy to handle without compromising on strength.\", \"Select from orthophthalic, vinyl ester, or phenolic resins for chemical exposure, marine-grade durability, or fire-critical environments.\"]', '[\"Petrochemical Refineries\", \"Marine Platforms & Docks\", \"Water & Wastewater Treatment Plants\", \"Power Stations & Substations\", \"Manufacturing & Fabrication Facilities\", \"Bridge & Infrastructure Projects\"]', '[\"100% corrosion-proof for wet or chemical-prone environments\", \"Non-sparking and electrically safe\", \"Long-lasting, low-maintenance alternative to steel or aluminum\", \"Custom heights, safety cages, and anti-slip rungs available\", \"Easy to install and compliant with safety standards\"]', '[\"pdf/safe.pdf\"]', '[\"images/services/3.png\"]', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', 1, '::1', '', '', '2025-08-01 12:04:21', '2025-08-01 12:04:21'),
(9, 'Manufacturing', 'manufacturing-logo.png', '', '1', 'manufacturing', 'banner-manufacturing.jpg', 'Home > Verticals > Manufacturing', 'detail-manufacturing.png', 'Leading Manufacturing Solutions', 'We provide end-to-end digital solutions for the manufacturing industry, enabling automation and efficiency.', 'Our Offerings', 'Custom ERP systems, IoT integrations, predictive maintenance platforms, and supply chain automation.', 'ERP, IoT, AI, Robotics', '', '', 'manufacturing-services.jpg', 'Get in touch with our team at CREO Composites to discuss your project and get a tailored solution that meets your exact requirements.', -1, '::1', 'Manufacturing Vertical - Digital Solutions', 'Explore our innovative solutions for the manufacturing industry. Boost efficiency, automation, and growth with our services.', '2025-08-22 14:42:27', '2025-08-22 14:42:27'),
(10, 'GRATING', '[\"greyt.png\"]', '', '1', 'grating', 'banner-manufacturing.jpg', 'Home > Verticals > Manufacturing', 'detail-manufacturing.png', 'Leading Manufacturing Solutions', 'We provide end-to-end digital solutions for the manufacturing industry, enabling automation and efficiency.', 'Our Offerings', 'Custom ERP systems, IoT integrations, predictive maintenance platforms, and supply chain automation.', 'ERP, IoT, AI, Robotics', '', '', 'manufacturing-services.jpg', 'Contact us today to explore how our solutions can transform your business.', -1, '::1', 'Manufacturing Vertical - Digital Solutions', 'Explore our innovative solutions for the manufacturing industry. Boost efficiency, automation, and growth with our services.', '2025-08-23 12:56:06', '2025-08-23 12:56:06');

-- --------------------------------------------------------

--
-- Table structure for table `whyfrp`
--

CREATE TABLE `whyfrp` (
  `f_id` int NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `f_slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `icon` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `whyfrp`
--

INSERT INTO `whyfrp` (`f_id`, `title`, `f_slug`, `des`, `icon`, `status`, `ip`, `created_at`, `updated_at`, `meta_title`, `meta_des`) VALUES
(1, 'Anti-Slip', 'why-choose-us', 'Our FRP products feature a high-friction surface that significantly reduces the risk of slips and\n                    falls, even in wet or oily environments. Designed for industrial, marine, and public access areas,\n                    the anti-slip texture ensures reliable footing for enhanced safety. Its wear-resistant properties\n                    maintain performance over time, providing a long-lasting safety solution with minimal maintenance\n                    needs.', '[\"images/icon/Anti.png\"]', 1, '::1', '2025-07-29 11:06:30', '2025-07-29 11:06:30', '', ''),
(2, 'Easy Installation', 'We\'re Certified Company', 'FRP products are engineered for quick, straightforward installation without specialized tools or heavy equipment. Their lightweight yet strong structure allows for manual handling, reducing labor time and costs. Pre-fabricated designs, precise fittings, and modular components ensure seamless assembly, making them ideal for projects where speed and efficiency are crucial.', '[\"images/icon/Easy.png\"]', 1, '::1', '2025-07-29 11:06:32', '2025-07-29 11:06:32', '', ''),
(3, 'Flame Resistant', 'Offer 24/7 Quick Support', 'Our FRP solutions meet stringent fire safety standards, offering high flame-retardant performance without emitting toxic smoke. Designed for critical infrastructure, transportation, and public spaces, these materials resist ignition, self-extinguish quickly, and maintain structural integrity under high temperatures. This makes them an ideal choice where safety and compliance are top priorities.', '[\"images/icon/Flame.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(5, 'Free Flow Design', 'Offer 24/7 Quick Support', 'FRP offers unmatched design flexibility, allowing it to be fabricated in virtually any shape, size, length, or color. This adaptability enables customized solutions that meet exact project requirements without compromising strength or durability. Whether for structural components, decorative elements, or specialized applications, FRP’s versatile manufacturing process ensures precision engineering, seamless integration, and aesthetically pleasing results across industries.', '[\"images/icon/Free.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(6, 'Light Weight', 'Offer 24/7 Quick Support', 'FRP components deliver exceptional strength while being significantly lighter than metal\n                    alternatives. This weight advantage allows for easier handling, faster installation, and reduced\n                    structural load without compromising durability or performance. Lightweight design lowers transport\n                    costs, minimizes lifting equipment requirements, and offers improved versatility in applications\n                    ranging from construction to marine and electrical installations.', '[\"images/icon/Light.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(7, 'Long Service Life', 'Offer 24/7 Quick Support', 'FRP’s unique combination of corrosion resistance, strength, and durability translates into an exceptionally long operational lifespan. Even in aggressive environments, it maintains its structural and aesthetic integrity for decades, reducing replacement frequency and ensuring long-term value for infrastructure and industrial investments.', '[\"images/icon/Long.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(8, 'Low Maintenance', 'Offer 24/7 Quick Support', 'FRP products require minimal upkeep thanks to their resistance to corrosion, weathering, and chemical damage. Their durable surfaces eliminate the need for painting, galvanizing, or rust-proofing, significantly reducing lifetime costs. This makes them an ideal choice for remote or hard-to-reach installations where maintenance is difficult or costly.', '[\"images/icon/Low.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(9, 'Modular', 'Offer 24/7 Quick Support', 'FRP systems are designed with modularity in mind, enabling flexible configuration and quick on-site assembly. Components can be easily adjusted, expanded, or replaced, reducing downtime and installation costs. This adaptability makes FRP an excellent choice for industries that require scalable, customizable solutions, such as platforms, walkways, cable management systems, and protective barriers.', '[\"images/icon/Modular.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(10, 'Rust Proof', 'Offer 24/7 Quick Support', 'Engineered with corrosion-resistant properties, FRP materials remain unaffected by moisture, chemicals, and saltwater exposure. Unlike steel, they will not rust, pit, or degrade in harsh environments, making them ideal for coastal, chemical processing, and industrial applications. This ensures long service life, reduced maintenance costs, and consistent performance in even the most aggressive conditions.', '[\"images/icon/Rust.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(11, 'Extraordinarily Strong', 'Offer 24/7 Quick Support', 'FRP offers exceptional tensile and compressive strength, enabling it to withstand heavy loads and extreme stresses. Advanced reinforcement technology ensures structural integrity across demanding applications such as bridges, platforms, and load-bearing components. Its unique strength-to-weight ratio allows for robust construction while minimizing overall mass, making it a preferred choice for high-performance engineering projects.', '[\"images/icon/Strong.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(12, 'Non-Conductive', 'Offer 24/7 Quick Support', 'FRP materials are inherently non-conductive, making them safe for use around electrical installations and high-voltage environments. This property eliminates the risk of electric shock, making FRP an excellent alternative to metal for cable trays, ladders, platforms, and safety railings in power plants, substations, and telecom facilities.', '[\"images/icon/Conductive.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(13, 'UV Resistant\n', 'Offer 24/7 Quick Support', 'Formulated with UV-stabilized resins, our FRP products maintain color, strength, and integrity even after prolonged sun exposure. Ideal for outdoor applications, they resist degradation, chalking, and brittleness caused by UV radiation. This ensures a long-lasting, maintenance-free solution for infrastructure, marine, and architectural projects in high-sunlight regions.', '[\"images/icon/uv.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(14, 'Weather Resistant', 'Offer 24/7 Quick Support', 'Designed to withstand extreme temperatures, moisture, and wind, FRP retains its performance and appearance under all weather conditions. Unlike metals and wood, it does not warp, corrode, or degrade when exposed to rain, snow, UV rays, or saltwater, ensuring long-term durability in outdoor environments.', '[\"images/icon/Weather.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(15, 'Sustainability', 'Offer 24/7 Quick Support', 'FRP products contribute to sustainable development by reducing the need for frequent replacement, lowering material waste, and minimizing maintenance-related environmental impacts. Many components can be manufactured with recycled content and are fully recyclable at end of life. Their long lifespan and low energy footprint support eco-friendly engineering.', '[\"images/icon/Sunstaiblity.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', ''),
(16, 'High Strength-to-Weight Ratio', 'Offer 24/7 Quick Support', 'FRP delivers the structural performance of steel at a fraction of the weight, enabling easier handling and reduced installation costs. This outstanding strength-to-weight ratio makes it ideal for aerospace, transportation, marine, and infrastructure applications where high load-bearing capacity and low mass are equally important.', '[\"images/icon/High.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `whyfrp1`
--

CREATE TABLE `whyfrp1` (
  `f_id` int NOT NULL,
  `title` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `f_slug` varchar(70) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `icon` text COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `whyfrp1`
--

INSERT INTO `whyfrp1` (`f_id`, `title`, `f_slug`, `des`, `icon`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, 'Anti-Slip', 'why-choose-us', 'All the Lorem Ipsum generators on the Internet tend.\n\n', '[\"images/icon/Anti.png\"]', 1, '::1', '2025-07-29 11:06:30', '2025-07-29 11:06:30'),
(2, 'EASY Installation', 'We\'re Certified Company', 'All the Lorem Ipsum generators on the Internet tend.\n\n', '[\"images/icon/Easy.png\"]', 1, '::1', '2025-07-29 11:06:32', '2025-07-29 11:06:32'),
(3, 'Flame Resistant', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Flame.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(5, 'Free Flow Design', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Free.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(6, 'Lightweight', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Light.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(7, 'Long Service life', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Long.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(8, 'Low Maintenance', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Low.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(9, 'Modular', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Modular.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(10, 'Rust Proof', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Rust.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(11, 'Strong', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Strong.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(12, 'Non Conductive', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Conductive.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(13, 'UV Resistant', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/uv.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(14, 'Weather Resistant', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Weather.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(15, 'Sunstaiblity', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/Sunstaiblity.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33'),
(16, 'High Strength To Weight Ratio', 'Offer 24/7 Quick Support', 'All the Lorem Ipsum generators on the Internet tend.', '[\"images/icon/High.png\"]', 1, '::1', '2025-07-29 11:06:33', '2025-07-29 11:06:33');

-- --------------------------------------------------------

--
-- Table structure for table `whypartner`
--

CREATE TABLE `whypartner` (
  `id` int NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `des` text COLLATE utf8mb4_general_ci NOT NULL,
  `icon` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `ip` varchar(30) COLLATE utf8mb4_general_ci NOT NULL,
  `status` tinyint NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `whypartner`
--

INSERT INTO `whypartner` (`id`, `title`, `des`, `icon`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Trusted Partner dsfdsdfsdfdf', 'We provide high-quality FRP solutions with excellent durability.', '[\"ri-global-line\"]', '::1', 1, '2025-09-02 12:18:53', '2025-09-02 12:18:53'),
(2, 'Trusted Partner dsfdsdfsdfdf', 'We provide high-quality FRP solutions with excellent durability.', 'partner-icon.png', '::1', -1, '2025-09-02 12:21:28', '2025-09-02 12:21:28');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `address`
--
ALTER TABLE `address`
  ADD PRIMARY KEY (`address_id`);

--
-- Indexes for table `application`
--
ALTER TABLE `application`
  ADD PRIMARY KEY (`applicant_id`);

--
-- Indexes for table `blog`
--
ALTER TABLE `blog`
  ADD PRIMARY KEY (`blog_id`);

--
-- Indexes for table `contact_form`
--
ALTER TABLE `contact_form`
  ADD PRIMARY KEY (`c_id`);

--
-- Indexes for table `partners`
--
ALTER TABLE `partners`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `partners1`
--
ALTER TABLE `partners1`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `partner_form`
--
ALTER TABLE `partner_form`
  ADD PRIMARY KEY (`p_id`);

--
-- Indexes for table `service`
--
ALTER TABLE `service`
  ADD PRIMARY KEY (`s_id`);

--
-- Indexes for table `service1`
--
ALTER TABLE `service1`
  ADD PRIMARY KEY (`s_id`);

--
-- Indexes for table `store_setting`
--
ALTER TABLE `store_setting`
  ADD PRIMARY KEY (`store_id`);

--
-- Indexes for table `store_setting1`
--
ALTER TABLE `store_setting1`
  ADD PRIMARY KEY (`store_id`);

--
-- Indexes for table `sustainability`
--
ALTER TABLE `sustainability`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `team`
--
ALTER TABLE `team`
  ADD PRIMARY KEY (`t_id`);

--
-- Indexes for table `team1`
--
ALTER TABLE `team1`
  ADD PRIMARY KEY (`t_id`);

--
-- Indexes for table `team_form`
--
ALTER TABLE `team_form`
  ADD PRIMARY KEY (`t_id`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`testimonial_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexes for table `verticles`
--
ALTER TABLE `verticles`
  ADD PRIMARY KEY (`v_id`);

--
-- Indexes for table `web_about`
--
ALTER TABLE `web_about`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_application`
--
ALTER TABLE `web_application`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_contact`
--
ALTER TABLE `web_contact`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_footer`
--
ALTER TABLE `web_footer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_frp`
--
ALTER TABLE `web_frp`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_home`
--
ALTER TABLE `web_home`
  ADD PRIMARY KEY (`home_id`);

--
-- Indexes for table `web_partner`
--
ALTER TABLE `web_partner`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_service`
--
ALTER TABLE `web_service`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_slider`
--
ALTER TABLE `web_slider`
  ADD PRIMARY KEY (`slider_id`);

--
-- Indexes for table `web_sustainability`
--
ALTER TABLE `web_sustainability`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_team`
--
ALTER TABLE `web_team`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_verticals`
--
ALTER TABLE `web_verticals`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `whyfrp`
--
ALTER TABLE `whyfrp`
  ADD PRIMARY KEY (`f_id`);

--
-- Indexes for table `whyfrp1`
--
ALTER TABLE `whyfrp1`
  ADD PRIMARY KEY (`f_id`);

--
-- Indexes for table `whypartner`
--
ALTER TABLE `whypartner`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `address`
--
ALTER TABLE `address`
  MODIFY `address_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `application`
--
ALTER TABLE `application`
  MODIFY `applicant_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `blog`
--
ALTER TABLE `blog`
  MODIFY `blog_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `contact_form`
--
ALTER TABLE `contact_form`
  MODIFY `c_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=127;

--
-- AUTO_INCREMENT for table `partners`
--
ALTER TABLE `partners`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `partners1`
--
ALTER TABLE `partners1`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `partner_form`
--
ALTER TABLE `partner_form`
  MODIFY `p_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `service`
--
ALTER TABLE `service`
  MODIFY `s_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `service1`
--
ALTER TABLE `service1`
  MODIFY `s_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `store_setting`
--
ALTER TABLE `store_setting`
  MODIFY `store_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `store_setting1`
--
ALTER TABLE `store_setting1`
  MODIFY `store_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `sustainability`
--
ALTER TABLE `sustainability`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `team`
--
ALTER TABLE `team`
  MODIFY `t_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `team1`
--
ALTER TABLE `team1`
  MODIFY `t_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `team_form`
--
ALTER TABLE `team_form`
  MODIFY `t_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `testimonial_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `verticles`
--
ALTER TABLE `verticles`
  MODIFY `v_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `web_about`
--
ALTER TABLE `web_about`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_application`
--
ALTER TABLE `web_application`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_contact`
--
ALTER TABLE `web_contact`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_footer`
--
ALTER TABLE `web_footer`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `web_frp`
--
ALTER TABLE `web_frp`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_home`
--
ALTER TABLE `web_home`
  MODIFY `home_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `web_partner`
--
ALTER TABLE `web_partner`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_service`
--
ALTER TABLE `web_service`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_slider`
--
ALTER TABLE `web_slider`
  MODIFY `slider_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `web_sustainability`
--
ALTER TABLE `web_sustainability`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_team`
--
ALTER TABLE `web_team`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `web_verticals`
--
ALTER TABLE `web_verticals`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `whyfrp`
--
ALTER TABLE `whyfrp`
  MODIFY `f_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `whyfrp1`
--
ALTER TABLE `whyfrp1`
  MODIFY `f_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `whypartner`
--
ALTER TABLE `whypartner`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
