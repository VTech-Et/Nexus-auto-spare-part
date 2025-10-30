-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 12, 2024 at 08:18 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `spareparts`
--

-- --------------------------------------------------------

--
-- Table structure for table `cars`
--

CREATE TABLE `cars` (
  `Car_Id` int(7) NOT NULL,
  `Car_Brand` varchar(20) NOT NULL,
  `Car_Name` varchar(20) NOT NULL,
  `Car_Type` varchar(30) NOT NULL,
  `Car_Consumption` varchar(20) NOT NULL,
  `Car_Year` int(4) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cars`
--

INSERT INTO `cars` (`Car_Id`, `Car_Brand`, `Car_Name`, `Car_Type`, `Car_Consumption`, `Car_Year`) VALUES
(1, 'BMW', 'M5', 'Sedan', 'Fuel', 2003),
(2, 'BMW', 'M6', 'Sedan', 'Fuel', 2003),
(3, 'Brand', 'M5', 'dfas', 'sdfasd', 2003);

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `C_ID` int(6) NOT NULL,
  `C_Name` varchar(20) NOT NULL,
  `C_UserName` varchar(30) NOT NULL,
  `C_Password` varchar(50) NOT NULL,
  `C_PhoneNum1` char(13) DEFAULT NULL,
  `C_PhoneNum2` char(13) DEFAULT NULL,
  `C_City` varchar(30) DEFAULT 'A.A',
  `C_HNo` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`C_ID`, `C_Name`, `C_UserName`, `C_Password`, `C_PhoneNum1`, `C_PhoneNum2`, `C_City`, `C_HNo`) VALUES
(1, '$cname', '$cuname', '$cpass', '$cphnum', NULL, 'A.A', NULL),
(2, 'Junior ', 'iamtheonlymrspy@gmail.com', 'aasdfg', NULL, NULL, 'A.A', NULL),
(6, 'Junior ', 'xcvbn@gmail.com', 'sdfghjkl', NULL, NULL, 'A.A', NULL),
(7, 'Amanuel Tadele Zewdi', 'amanueltzb@gmail.com', 'asdfg', NULL, NULL, 'A.A', NULL),
(8, 'Beki', 'beki@gmail.com', 'beki123', NULL, NULL, 'A.A', NULL),
(9, 'Melkamu', 'melkamu@gmail.com', 'melke123', '', NULL, 'A.A', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `ordereditems`
--

CREATE TABLE `ordereditems` (
  `O_Id` int(6) NOT NULL,
  `P_Id` int(7) NOT NULL,
  `Quantity` int(2) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `O_Id` int(6) NOT NULL,
  `C_Id` int(6) NOT NULL,
  `O_Time` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ownedcar`
--

CREATE TABLE `ownedcar` (
  `C_ID` int(6) NOT NULL,
  `Car_Id` int(7) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `parts`
--

CREATE TABLE `parts` (
  `P_Id` int(7) NOT NULL,
  `P_Image` varchar(100) NOT NULL,
  `P_Name` varchar(20) NOT NULL,
  `P_Model` varchar(20) NOT NULL,
  `Catagory` varchar(20) NOT NULL,
  `P_Des` text DEFAULT NULL,
  `P_Year` int(4) NOT NULL,
  `P_Price` double(6,2) NOT NULL,
  `P_Quantity` int(6) DEFAULT 1,
  `Car_Id` int(7) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `parts`
--

INSERT INTO `parts` (`P_Id`, `P_Image`, `P_Name`, `P_Model`, `Catagory`, `P_Des`, `P_Year`, `P_Price`, `P_Quantity`, `Car_Id`) VALUES
(2, 'uploads/32_timing_belt_vs_chain-removebg-preview.png', 'TIMING BELT/chain', 'T47', 'Mechanical Parts', 'Critical for the engines valve.', 2000, 215.00, 5, 1),
(3, 'uploads/32_timing_belt_vs_chain-removebg-preview.png', 'TIMING BELT/chain', 'T47', 'Mechanical Parts', 'Critical for the engine\'s valve. Regular replacement is essential to prevent potential damage.', 2000, 215.00, 5, 1),
(5, '', 'Oil Filter', 'XYZ789', '', 'Premium oil filter for engine protection', 2021, 12.99, 50, NULL),
(6, '', 'Brake Pads', '123DEF', '', 'Durable brake pads for enhanced stopping power', 2020, 34.99, 25, NULL),
(7, '', 'Air Filter', '456GHI', '', 'Efficient air filter for optimal engine performance', 2023, 15.99, 75, NULL),
(8, '', 'Battery', 'JKL321', '', 'Long-lasting battery for reliable starting power', 2022, 89.99, 20, NULL),
(9, '', 'Transmission Fluid', 'LMN456', '', 'Synthetic transmission fluid for smooth shifting', 2022, 19.99, 30, NULL),
(13, '', 'Tire Pressure Gauge', 'XYZ678', '', 'Digital tire pressure gauge for accurate readings', 2022, 24.99, 15, NULL),
(15, '', 'Ignition Coil', 'DEF234', '', 'Ignition coil for reliable engine ignition', 2020, 29.99, 25, NULL),
(16, '', 'Brake Fluid', 'GHI567', '', 'High-performance brake fluid for optimal braking', 2023, 16.99, 30, NULL),
(17, '', 'Shock Absorbers', 'JKL890', '', 'Quality shock absorbers for a smooth ride', 2022, 44.99, 10, NULL),
(18, '', 'Oxygen Sensor', 'MNO123', '', 'Oxygen sensor for precise fuel injection', 2021, 39.99, 15, NULL),
(19, '', 'Power Steering Fluid', 'PQR456', '', 'Power steering fluid for smooth steering operation', 2020, 12.99, 25, NULL),
(20, '', 'Wheel Bearing', 'STU789', '', 'Wheel bearing for reliable wheel rotation', 2023, 22.99, 20, NULL),
(21, '', 'Alternator', 'VWX012', '', 'Alternator for efficient electrical power generation', 2022, 79.99, 10, NULL),
(22, '', 'Thermostat', 'YZA345', '', 'Thermostat for maintaining optimal engine temperature', 2021, 18.99, 30, NULL),
(23, '', 'Catalytic Converter', 'BCD678', '', 'Catalytic converter for emission control', 2020, 149.99, 5, NULL),
(24, '', 'Fuel Injector', 'EFG901', '', 'Fuel injector for precise fuel delivery', 2023, 32.99, 15, NULL),
(25, '', 'Starter Motor', 'HIJ234', '', 'Starter motor for reliable engine starting', 2022, 54.99, 10, NULL),
(26, '', 'Spark Plug Wires', 'KLM567', '', 'High-quality spark plug wires for efficient ignition', 2021, 14.99, 25, NULL),
(27, '', 'Engine Oil', 'NOP890', '', 'Full synthetic engine oil for engine protection', 2020, 29.99, 40, NULL),
(28, '', 'Drive Belt', 'PQR123', '', 'Durable drive belt for reliable engine operation', 2023, 9.99, 30, NULL),
(29, '', 'Windshield Washer Fl', 'STU456', '', 'Premium windshield washer fluid for clear vision', 2022, 6.99, 50, NULL),
(30, '', 'Exhaust Pipe', 'VWX789', '', 'Stainless steel exhaust pipe for durability', 2021, 49.99, 10, NULL),
(31, '', 'Air Conditioning Com', 'YZA012', '', 'AC compressor for efficient cooling', 2020, 89.99, 5, NULL),
(32, '', 'Brake Calipers', 'BCD345', '', 'High-performance brake calipers for improved braking', 2023, 64.99, 8, NULL),
(33, '', 'Steering Rack', 'EFG678', '', 'Power steering rack for smooth steering', 2022, 74.99, 7, NULL),
(34, '', 'Clutch Kit', 'HIJ901', '', 'Complete clutch kit for reliable shifting', 2021, 99.99, 12, NULL),
(35, '', 'Tie Rod Ends', 'KLM234', '', 'Tie rod ends for steering stability', 2020, 18.99, 20, NULL),
(36, '', 'Ball Joints', 'NOP567', '', 'Ball joints for suspension performance', 2023, 24.99, 15, NULL),
(37, '', 'Serpentine Belt', 'PQR890', '', 'Serpentine belt for multiple accessory drives', 2022, 12.99, 25, NULL),
(38, '', 'Engine Mount', 'STU012', '', 'Engine mount for vibration reduction', 2021, 21.99, 15, NULL),
(39, '', 'Fuel Pump', 'VWX345', '', 'High-pressure fuel pump for fuel delivery', 2020, 49.99, 10, NULL),
(40, '', 'Radiator Fan', 'YZA678', '', 'Radiator fan for efficient cooling', 2023, 34.99, 8, NULL),
(41, '', 'Control Arm', 'BCD901', '', 'Control arm for suspension support', 2022, 29.99, 15, NULL),
(42, '', 'Water Pump', 'EFG234', '', 'Water pump for efficient engine cooling', 2021, 39.99, 12, NULL),
(43, '', 'Throttle Body', 'HIJ567', '', 'Throttle body for precise air intake', 2020, 54.99, 10, NULL),
(44, '', 'Mass Air Flow Sensor', 'KLM890', '', 'Mass air flow sensor for accurate air measurement', 2023, 42.99, 12, NULL),
(45, '', 'Wheel Cylinder', 'NOP012', '', 'Wheel cylinder for reliable braking', 2022, 14.99, 20, NULL),
(46, '', 'PCV Valve', 'PQR345', '', 'PCV valve for crankcase ventilation', 2021, 7.99, 30, NULL),
(47, '', 'Camshaft Position Se', 'STU678', '', 'Camshaft position sensor for precise timing', 2020, 19.99, 25, NULL),
(48, '', 'Engine Control Modul', 'VWX901', '', 'Engine control module for optimal performance', 2023, 124.99, 5, NULL),
(49, '', 'Headlight Bulbs', 'YZA234', '', 'High-performance headlight bulbs for visibility', 2022, 9.99, 40, NULL),
(50, '', 'Tail Light Assembly', 'BCD567', '', 'Tail light assembly for rear visibility', 2021, 34.99, 10, NULL),
(51, '', 'Brake Rotors', 'EFG890', '', 'High-quality brake rotors for efficient braking', 2020, 44.99, 15, NULL),
(52, '', 'Spark Plug Gap Tool', 'HIJ012', '', 'Tool for adjusting spark plug gaps', 0, 4.99, 100, NULL),
(53, '', 'Transmission Filter', 'KLM345', '', 'Transmission filter for clean fluid', 2023, 13.99, 25, NULL),
(54, '', 'Exhaust Manifold', 'NOP678', '', 'Exhaust manifold for efficient exhaust flow', 2022, 54.99, 8, NULL),
(55, '', 'Crankshaft Position ', 'PQR901', '', 'Crankshaft position sensor for engine timing', 2021, 24.99, 20, NULL),
(56, '', 'Hub Assembly', 'STU234', '', 'Wheel hub assembly for smooth wheel rotation', 2020, 38.99, 10, NULL),
(57, '', 'Cylinder Head Gasket', 'VWX567', '', 'Cylinder head gasket for engine sealing', 2023, 29.99, 15, NULL),
(58, '', 'Suspension Struts', 'YZA890', '', 'High-performance suspension struts for a smooth ride', 2022, 64.99, 8, NULL),
(59, '', 'Timing Belt Kit', 'BCD012', '', 'Complete timing belt kit for engine timing', 2021, 49.99, 12, NULL),
(60, '', 'EGR Valve', 'EFG345', '', 'EGR valve for emission control', 2020, 32.99, 10, NULL),
(61, '', 'Drive Shaft', 'HIJ678', '', 'Drive shaft for power transmission', 2023, 89.99, 5, NULL),
(62, '', 'Universal Joint', 'KLM901', '', 'Universal joint for smooth power transfer', 2022, 15.99, 20, NULL),
(63, '', 'Intake Manifold Gask', 'NOP234', '', 'Intake manifold gasket for air sealing', 2021, 12.99, 25, NULL),
(64, '', 'Fuel Tank Cap', 'PQR567', '', 'Fuel tank cap for sealing and safety', 2020, 7.99, 30, NULL),
(65, '', 'Wheel Lug Nuts', 'STU890', '', 'Durable wheel lug nuts for secure wheel attachment', 2023, 4.99, 100, NULL),
(66, '', 'Windshield Wipers', 'VWX012', '', 'Windshield wipers for clear visibility in rain', 2022, 11.99, 30, NULL),
(67, '', 'Strut Mount', 'YZA345', '', 'Strut mount for suspension support', 2021, 16.99, 20, NULL),
(68, '', 'Power Steering Pump', 'BCD678', '', 'Power steering pump for smooth steering operation', 2020, 54.99, 8, NULL),
(69, '', 'CV Joint', 'EFG901', '', 'CV joint for smooth rotation and power transfer', 2023, 29.99, 12, NULL),
(70, '', 'Traction Control Sen', 'HIJ234', '', 'Sensor for traction control system', 2022, 22.99, 15, NULL),
(71, '', 'Radiator Cap', 'KLM567', '', 'Radiator cap for coolant pressure control', 2021, 5.99, 50, NULL),
(72, '', 'Fuel Pressure Regula', 'NOP890', '', 'Regulator for precise fuel pressure control', 2020, 18.99, 25, NULL),
(73, '', 'Fuel Tank', 'PQR123', '', 'Fuel tank for storing fuel securely', 2023, 99.99, 5, NULL),
(74, '', 'Emission Control Mod', 'STU456', '', 'Module for emission control system', 2022, 79.99, 7, NULL),
(75, '', 'Camshaft', 'VWX789', '', 'Camshaft for engine valve operation', 2021, 44.99, 10, NULL),
(76, '', 'Brake Hose', 'YZA012', '', 'Flexible brake hose for brake fluid transfer', 2020, 9.99, 40, NULL),
(77, '', 'Engine Fan Belt', 'BCD345', '', 'Fan belt for engine cooling fan operation', 2023, 8.99, 30, NULL),
(78, '', 'Ignition Control Mod', 'EFG678', '', 'Module for ignition system control', 2022, 38.99, 10, NULL),
(79, '', 'Axle Shaft', 'HIJ901', '', 'Axle shaft for power transmission to the wheels', 2021, 64.99, 8, NULL),
(80, '', 'Fuel Filler Neck', 'KLM234', '', 'Filler neck for fuel tank filling', 2020, 14.99, 25, NULL),
(81, '', 'Oxygen Sensor Relay', 'NOP567', '', 'Relay for oxygen sensor operation', 2023, 7.99, 30, NULL),
(82, '', 'Map Sensor', 'PQR890', '', 'Sensor for manifold absolute pressure measurement', 2022, 22.99, 15, NULL),
(83, '', 'Blower Motor', 'STU012', '', 'Motor for HVAC blower operation', 2021, 34.99, 10, NULL),
(84, '', 'Starter Solenoid', 'VWX345', '', 'Solenoid for starter motor engagement', 2020, 12.99, 20, NULL),
(85, '', 'Vacuum Pump', 'YZA678', '', 'Pump for creating vacuum for various systems', 2023, 28.99, 12, NULL),
(86, '', 'Knock Sensor', 'BCD901', '', 'Sensor for detecting engine knocking', 2022, 17.99, 25, NULL),
(87, '', 'Door Lock Actuator', 'EFG234', '', 'Actuator for power door lock operation', 2021, 19.99, 20, NULL),
(88, '', 'Ignition Switch', 'HIJ567', '', 'Switch for ignition system control', 2020, 14.99, 30, NULL),
(89, '', 'Cruise Control Modul', 'KLM890', '', 'Module for cruise control system', 2023, 42.99, 10, NULL),
(90, '', 'Heater Core', 'NOP012', '', 'Heater core for vehicle heating system', 2022, 36.99, 8, NULL),
(91, '', 'Fuel Tank Sending Un', 'PQR345', '', 'Unit for fuel level measurement in the tank', 2021, 26.99, 15, NULL),
(92, '', 'Ignition Distributor', 'STU678', '', 'Distributor for ignition system', 2020, 49.99, 8, NULL),
(93, '', 'Cabin Heater Blower', 'YZA234', '', 'Blower for cabin heating and cooling', 2023, 29.99, 10, NULL),
(94, 'uploads/Parts/photo_86_2024-01-12_02-24-24.jpg', 'Castrol', 'Engine Oil(SAE0w)', 'Oils and Fluids', 'Critical for the engine\'s valve. Regular replacement is essential to prevent potential damage.', 2000, 215.00, 30, 1);

-- --------------------------------------------------------

--
-- Table structure for table `selleditem`
--

CREATE TABLE `selleditem` (
  `Seller_Id` int(6) NOT NULL,
  `P_Id` int(7) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `selleditem`
--

INSERT INTO `selleditem` (`Seller_Id`, `P_Id`) VALUES
(2, 5),
(2, 94);

-- --------------------------------------------------------

--
-- Table structure for table `seller`
--

CREATE TABLE `seller` (
  `Seller_Id` int(6) NOT NULL,
  `Seller_CompName` varchar(50) NOT NULL,
  `Seller_Liscence` varchar(100) NOT NULL,
  `Seller_UserName` varchar(50) NOT NULL,
  `Seller_Pass` varchar(50) NOT NULL,
  `Seller_Phone` char(13) DEFAULT NULL,
  `Seller_City` varchar(20) DEFAULT 'A.A'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `seller`
--

INSERT INTO `seller` (`Seller_Id`, `Seller_CompName`, `Seller_Liscence`, `Seller_UserName`, `Seller_Pass`, `Seller_Phone`, `Seller_City`) VALUES
(1, 'Melkamu', 'uploads/Parts', 'melkamu@gmail.com', 'melke', NULL, 'A.A'),
(2, 'Beki', 'uploads/Parts', 'beki@gmail.com', 'bekilachew', NULL, 'A.A');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cars`
--
ALTER TABLE `cars`
  ADD PRIMARY KEY (`Car_Id`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`C_ID`);

--
-- Indexes for table `ordereditems`
--
ALTER TABLE `ordereditems`
  ADD KEY `O_Id` (`O_Id`),
  ADD KEY `P_Id` (`P_Id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`O_Id`),
  ADD KEY `C_Id` (`C_Id`);

--
-- Indexes for table `ownedcar`
--
ALTER TABLE `ownedcar`
  ADD KEY `C_ID` (`C_ID`),
  ADD KEY `Car_Id` (`Car_Id`);

--
-- Indexes for table `parts`
--
ALTER TABLE `parts`
  ADD PRIMARY KEY (`P_Id`),
  ADD KEY `Car_Id` (`Car_Id`) USING BTREE;

--
-- Indexes for table `selleditem`
--
ALTER TABLE `selleditem`
  ADD KEY `Seller_Id` (`Seller_Id`),
  ADD KEY `P_Id` (`P_Id`);

--
-- Indexes for table `seller`
--
ALTER TABLE `seller`
  ADD PRIMARY KEY (`Seller_Id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cars`
--
ALTER TABLE `cars`
  MODIFY `Car_Id` int(7) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `C_ID` int(6) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `O_Id` int(6) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `parts`
--
ALTER TABLE `parts`
  MODIFY `P_Id` int(7) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=95;

--
-- AUTO_INCREMENT for table `seller`
--
ALTER TABLE `seller`
  MODIFY `Seller_Id` int(6) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `ordereditems`
--
ALTER TABLE `ordereditems`
  ADD CONSTRAINT `ordereditems_ibfk_1` FOREIGN KEY (`O_Id`) REFERENCES `orders` (`O_Id`),
  ADD CONSTRAINT `ordereditems_ibfk_2` FOREIGN KEY (`P_Id`) REFERENCES `parts` (`P_Id`);

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`C_Id`) REFERENCES `customers` (`C_ID`);

--
-- Constraints for table `ownedcar`
--
ALTER TABLE `ownedcar`
  ADD CONSTRAINT `ownedcar_ibfk_1` FOREIGN KEY (`C_ID`) REFERENCES `customers` (`C_ID`),
  ADD CONSTRAINT `ownedcar_ibfk_2` FOREIGN KEY (`Car_Id`) REFERENCES `cars` (`Car_Id`);

--
-- Constraints for table `parts`
--
ALTER TABLE `parts`
  ADD CONSTRAINT `FK_Car_Id` FOREIGN KEY (`Car_Id`) REFERENCES `cars` (`Car_Id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `selleditem`
--
ALTER TABLE `selleditem`
  ADD CONSTRAINT `selleditem_ibfk_1` FOREIGN KEY (`Seller_Id`) REFERENCES `seller` (`Seller_Id`),
  ADD CONSTRAINT `selleditem_ibfk_2` FOREIGN KEY (`P_Id`) REFERENCES `parts` (`P_Id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
