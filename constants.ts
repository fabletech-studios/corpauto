
import { Vehicle, VehicleCategory, Testimonial } from './types';

const BENTLEY_IMAGES = [
  "https://cdn05.carsforsale.com/00c25c5f50de1d2aead527f01e7f7c35fa/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/3297c9a77ba170d4a2db4e57fafb3847/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00ab4f8956689353bd69653e57b28d63da/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/5832f1e82e7f07eb40c13405acf62a52/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/60af9f43792bb8ec98966d375046a51c/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00a93a6e3de4960c0ee9441fc48607541e/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00b2efa3ae7133ffc190431c2c59a6415e/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00c4d319b984f08808491853d20e6f164e/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00af9b77e10c2edd2426429f506a2cee89/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00d6467aa7713459e153ce4113cff3cf09/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00a4c14ba15e84f663c3d6bdda4b91097a/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/754e4c9777b4c749ce7f52c784d0eb84/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/2a2e0c92d54420bf046ed046ee9c2465/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00ca34b4b4d974156d00d72aeb02d9c773/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00d8d224332e01e6eb24c023c1281839d8/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00e6760b1879259fcb3897c283b3de3148/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/0089a8fc56c6d305308669530e999879ba/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/294449d4d1d9a7ab734d5d95662acf84/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00e20d9ae326bc74f5020063923a335846/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/28a9741656f56326556fa3cdea7102a7/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/00dac54c0f9d79f74f98f9b2d4c4cf84d0/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg",
  "https://cdn05.carsforsale.com/4d93f70c7054ca3cbe477def61f3366c/800x600/2006-bentley-continental-flying-spur-awd-4dr-sedan.jpg"
];

export const INVENTORY: Vehicle[] = [
  {
    id: 'bentley-06',
    year: 2006,
    make: "Bentley",
    model: "Continental Flying Spur",
    trim: "AWD 4dr Sedan",
    price: "Call for Price",
    mileage: "78,412 mi",
    category: VehicleCategory.LUXURY,
    imageUrl: BENTLEY_IMAGES[0],
    images: BENTLEY_IMAGES,
    stockNumber: "B06-C",
    drivetrain: "AWD",
    transmission: "Automatic",
    fuel: "Gas",
    isFeatured: true
  },
  { id: 'porsche-17', year: 2017, make: "Porsche", model: "Panamera", price: "$50,000", mileage: "50,633 mi", category: VehicleCategory.LUXURY, stockNumber: "P17", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'lincoln-18', year: 2018, make: "Lincoln", model: "Navigator", price: "$42,900", mileage: "85,721 mi", category: VehicleCategory.SUVS, stockNumber: "L18", drivetrain: "4WD", transmission: "Automatic" },
  { id: 'merc-14', year: 2014, make: "Mercedes-Benz", model: "GL-Class", price: "$28,900", mileage: "103,453 mi", category: VehicleCategory.SUVS, stockNumber: "M14", drivetrain: "AWD", transmission: "Automatic" },
  { id: 'maserati-12', year: 2012, make: "Maserati", model: "GranTurismo S", price: "$28,900", mileage: "65,973 mi", category: VehicleCategory.LUXURY, stockNumber: "MS12", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'f350-16', year: 2016, make: "Ford", model: "F-350 Super Duty", price: "$21,900", mileage: "285,870 mi", category: VehicleCategory.TRUCKS, stockNumber: "F350", drivetrain: "2WD", fuel: "Diesel", transmission: "Automatic" },
  { id: 'yukon-17', year: 2017, make: "GMC", model: "Yukon 1500 SLE", price: "$18,900", mileage: "200,375 mi", category: VehicleCategory.SUVS, stockNumber: "G17", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'f250-16', year: 2016, make: "Ford", model: "F-250 Super Duty", price: "$17,900", mileage: "247,991 mi", category: VehicleCategory.TRUCKS, stockNumber: "F250", drivetrain: "4WD", transmission: "Automatic" },
  { id: 'pacifica-18', year: 2018, make: "Chrysler", model: "Pacifica", price: "$18,900", mileage: "—", category: VehicleCategory.VANS, stockNumber: "C18", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'kia-20', year: 2020, make: "Kia", model: "Sorento L", price: "$12,900", mileage: "145,597 mi", category: VehicleCategory.SUVS, stockNumber: "K20", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'econoline-13', year: 2013, make: "Ford", model: "Econoline", price: "$7,900", mileage: "427,358 mi", category: VehicleCategory.VANS, stockNumber: "E13", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'accord-06', year: 2006, make: "Honda", model: "Accord EX", price: "$6,900", mileage: "271,970 mi", category: VehicleCategory.CARS, stockNumber: "H06", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'jag-02', year: 2002, make: "Jaguar", model: "X-TYPE 2.5", price: "$6,900", mileage: "205,000 mi", category: VehicleCategory.CARS, stockNumber: "J02", drivetrain: "AWD", transmission: "Automatic" },
  { id: 'colorado-05', year: 2005, make: "Chevrolet", model: "Colorado", price: "$6,900", mileage: "267,000 mi", category: VehicleCategory.TRUCKS, stockNumber: "C05", drivetrain: "2WD", transmission: "Manual" },
  { id: 'gclass-16', year: 2016, make: "Mercedes-Benz", model: "G-Class", price: "Call for Price", mileage: "136,470 mi", category: VehicleCategory.LUXURY, stockNumber: "MG16", drivetrain: "AWD", transmission: "Automatic" },
  { id: 'xj-12', year: 2012, make: "Jaguar", model: "XJ Supercharged", price: "Call for Price", mileage: "128,084 mi", category: VehicleCategory.LUXURY, stockNumber: "JX12", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'charger-18', year: 2018, make: "Dodge", model: "Charger Police", price: "Call for Price", mileage: "134,321 mi", category: VehicleCategory.CARS, stockNumber: "D18P", drivetrain: "AWD", transmission: "Automatic" },
  { id: 'silv-15', year: 2015, make: "Chevrolet", model: "Silverado 1500", price: "Call for Price", mileage: "71,703 mi", category: VehicleCategory.TRUCKS, stockNumber: "C15", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'charger-10', year: 2010, make: "Dodge", model: "Charger SXT", price: "Call for Price", mileage: "—", category: VehicleCategory.CARS, stockNumber: "D10", transmission: "Automatic" },
  { id: '200-13', year: 2013, make: "Chrysler", model: "200 Touring", price: "Call for Price", mileage: "45,427 mi", category: VehicleCategory.CARS, stockNumber: "CH13", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'f150-18', year: 2018, make: "Ford", model: "F-150 Super Cab", price: "Call for Price", mileage: "186,049 mi", category: VehicleCategory.TRUCKS, stockNumber: "F18", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'f250-08', year: 2008, make: "Ford", model: "F-250 Super Duty", price: "Call for Price", mileage: "48,786 mi", category: VehicleCategory.TRUCKS, stockNumber: "F08", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'trav-15', year: 2015, make: "Chevrolet", model: "Traverse LT", price: "Call for Price", mileage: "129,905 mi", category: VehicleCategory.SUVS, stockNumber: "CT15", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'clk-09', year: 2009, make: "Mercedes-Benz", model: "CLK-Class", price: "Call for Price", mileage: "107,804 mi", category: VehicleCategory.CARS, stockNumber: "M09", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'silv-07', year: 2007, make: "Chevrolet", model: "Silverado 1500", price: "Call for Price", mileage: "—", category: VehicleCategory.TRUCKS, stockNumber: "C07", drivetrain: "4WD", transmission: "Automatic" },
  { id: 'econ-17', year: 2017, make: "Ford", model: "Econoline", price: "Call for Price", mileage: "198,667 mi", category: VehicleCategory.VANS, stockNumber: "E17", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'econ-13-2', year: 2013, make: "Ford", model: "Econoline", price: "Call for Price", mileage: "158,133 mi", category: VehicleCategory.VANS, stockNumber: "E13X", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'accord-10', year: 2010, make: "Honda", model: "Accord EXL", price: "Call for Price", mileage: "—", category: VehicleCategory.CARS, stockNumber: "H10", drivetrain: "2WD", transmission: "Automatic" },
  { id: 'santa-08', year: 2008, make: "Hyundai", model: "Santa Fe GLS", price: "Call for Price", mileage: "—", category: VehicleCategory.SUVS, stockNumber: "HY08", drivetrain: "2WD", transmission: "Automatic" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: "Kyle P.",
    quote: "Shawn gave us great service and told us everything we need to know about the truck. Had us out the door in no time at all."
  },
  {
    id: 2,
    author: "Local Family",
    quote: "Everyone is so friendly and lovable. As soon as you walk in they make you feel like family. They are willing to work with your budget and time. They even stayed past closing time just to help me get the car that I wanted!"
  },
  {
    id: 3,
    author: "Repeat Client",
    quote: "Great company! Friendly and helpful staff! I have personally and professionally bought several vehicles from them."
  },
  {
    id: 4,
    author: "Recent Buyer",
    quote: "We had looked at so many other dealerships with no luck. Shawn was accommodating and courteous and helped us pick out the perfect van for us."
  }
];
