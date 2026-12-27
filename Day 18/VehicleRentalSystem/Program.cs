using System;
using System.Linq;

class Program
{
    static RentalService service = new RentalService();

    static void Main()
    {
        RentalConfiguration config = RentalConfiguration.Create();

        Console.WriteLine($"Welcome to {config.CompanyName}");

        SeedVehicles();

        string choice;

        do
        {
            Console.WriteLine("\n========== VEHICLE RENTAL MANAGEMENT ==========");
            Console.WriteLine("1. Add Vehicle");
            Console.WriteLine("2. Display All Vehicles");
            Console.WriteLine("3. Display Available Vehicles");
            Console.WriteLine("4. Register Customer");
            Console.WriteLine("5. Search Vehicle");
            Console.WriteLine("6. Book Vehicle");
            Console.WriteLine("7. Return Vehicle");
            Console.WriteLine("8. Calculate Rental Bill");
            Console.WriteLine("9. Display Booking History");
            Console.WriteLine("10. Display Company Statistics");
            Console.WriteLine("11. Exit");
            Console.WriteLine("12. Demonstrate C# Concepts");
            Console.Write("Enter your choice: ");

            choice = Console.ReadLine() ?? "";

            switch (choice)
            {
                case "1":
                    AddVehicle();
                    break;

                case "2":
                    service.DisplayMatches(service.Vehicles);
                    break;

                case "3":
                    service.DisplayMatches(
                        service.Vehicles.Where(v => v.IsAvailable));
                    break;

                case "4":
                    RegisterCustomer();
                    break;

                case "5":
                    SearchVehicle();
                    break;

                case "6":
                    BookVehicle();
                    break;

                case "7":
                    service.ReturnVehicle(ReadInt("Enter booking ID: "));
                    break;

                case "8":
                    CalculateBill();
                    break;

                case "9":
                    service.DisplayBookingHistory();
                    break;

                case "10":
                    Vehicle.DisplayCompanyDetails();
                    Vehicle.DisplayStatistics();
                    break;

                case "11":
                    Console.WriteLine("Thank you for using Vehicle Rental System!");
                    break;

                case "12":
                    DemonstrateConcepts();
                    break;

                default:
                    Console.WriteLine("Invalid menu choice.");
                    break;
            }
        } while (choice != "11");
    }

    static int ReadInt(string prompt)
    {
        int value;
        Console.Write(prompt);

        while (!int.TryParse(Console.ReadLine(), out value))
            Console.Write("Invalid integer. Try again: ");

        return value;
    }

    static decimal ReadDecimal(string prompt)
    {
        decimal value;
        Console.Write(prompt);

        while (!decimal.TryParse(Console.ReadLine(), out value))
            Console.Write("Invalid number. Try again: ");

        return value;
    }

    static string ReadText(string prompt)
    {
        string? value;

        do
        {
            Console.Write(prompt);
            value = Console.ReadLine();
        } while (string.IsNullOrWhiteSpace(value));

        return value.Trim();
    }

    static void SeedVehicles()
    {
        service.AddVehicle(new Car(101, "Hyundai Creta", 1500m,
            5, "Petrol", true)
        {
            RegistrationNumber = "AP39AB1234",
            VehicleColor = "White"
        });

        service.AddVehicle(new Car(102, "Maruti Swift", 1200m,
            5, "Petrol", true)
        {
            RegistrationNumber = "AP39CD5678",
            VehicleColor = "Red"
        });

        service.AddVehicle(new Bike(201, "Honda Activa", 500m,
            110, true, 45m)
        {
            RegistrationNumber = "AP39EF1234",
            VehicleColor = "Black"
        });

        service.AddVehicle(new Bike(202, "Royal Enfield", 1000m,
            350, true, 35m)
        {
            RegistrationNumber = "AP39GH5678",
            VehicleColor = "Green"
        });

        service.AddVehicle(new Truck(301, "Tata Truck", 3000m,
            5m, 6, 6m)
        {
            RegistrationNumber = "AP39JK1234",
            VehicleColor = "Blue"
        });

        service.AddVehicle(new Truck(302, "Eicher Truck", 4000m,
            8m, 10, 10m)
        {
            RegistrationNumber = "AP39LM5678",
            VehicleColor = "Yellow"
        });
    }

    static void AddVehicle()
    {
        Console.WriteLine("\n1. Car");
        Console.WriteLine("2. Bike");
        Console.WriteLine("3. Truck");

        int type = ReadInt("Select vehicle type: ");

        if (type < 1 || type > 3)
        {
            Console.WriteLine("Invalid vehicle type.");
            return;
        }

        int id = ReadInt("Enter vehicle ID: ");

        if (id <= 0 || service.Vehicles.Any(v => v.VehicleId == id))
        {
            Console.WriteLine("Enter a positive, unique vehicle ID.");
            return;
        }

        string name = ReadText("Enter vehicle name: ");
        string registration = ReadText("Enter registration number: ");
        string color = ReadText("Enter color: ");
        decimal price = ReadDecimal("Enter rental price per day: ");

        if (price <= 0)
        {
            Console.WriteLine("Price must be positive.");
            return;
        }

        Vehicle vehicle;

        switch (type)
        {
            case 1:
                int seats = ReadInt("Number of seats: ");
                string fuel = ReadText("Fuel type: ");
                bool ac = ReadInt("AC available (1 Yes / 0 No): ") == 1;

                if (seats <= 0)
                {
                    Console.WriteLine("Invalid seat count.");
                    return;
                }

                vehicle = new Car(id, name, price, seats, fuel, ac)
                {
                    RegistrationNumber = registration,
                    VehicleColor = color
                };
                break;

            case 2:
                int engine = ReadInt("Engine capacity (cc): ");
                bool helmet = ReadInt("Helmet available (1 Yes / 0 No): ") == 1;
                decimal mileage = ReadDecimal("Mileage: ");

                if (engine <= 0 || mileage <= 0)
                {
                    Console.WriteLine("Invalid bike details.");
                    return;
                }

                vehicle = new Bike(id, name, price, engine, helmet, mileage)
                {
                    RegistrationNumber = registration,
                    VehicleColor = color
                };
                break;

            default:
                decimal capacity = ReadDecimal("Loading capacity (tonnes): ");
                int wheels = ReadInt("Number of wheels: ");
                decimal maxLoad = ReadDecimal("Maximum load (tonnes): ");

                if (capacity <= 0 || wheels <= 0 || maxLoad <= 0)
                {
                    Console.WriteLine("Invalid truck details.");
                    return;
                }

                vehicle = new Truck(id, name, price, capacity, wheels, maxLoad)
                {
                    RegistrationNumber = registration,
                    VehicleColor = color
                };
                break;
        }

        service.AddVehicle(vehicle);
    }

    static void RegisterCustomer()
    {
        string name = ReadText("Customer name: ");

        if (service.Customers.Any(c => c.CustomerName.Equals(
            name, StringComparison.OrdinalIgnoreCase)))
        {
            Console.WriteLine("Customer name already registered.");
            return;
        }

        string email = ReadText("Email: ");
        string phone = ReadText("Phone number: ");
        int age = ReadInt("Age: ");

        if (age <= 0)
        {
            Console.WriteLine("Invalid age.");
            return;
        }

        string city = ReadText("City: ");

        Customer customer = RentalService.RegisterCustomer(
            customerName: name,
            email: email,
            phoneNumber: phone,
            age: age,
            city: city);

        string pin;

        do
        {
            Console.Write("Enter sample 4-digit PIN: ");
            pin = "";

            while (true)
            {
                ConsoleKeyInfo key = Console.ReadKey(true);

                if (key.Key == ConsoleKey.Enter)
                    break;

                if (key.Key == ConsoleKey.Backspace)
                {
                    if (pin.Length > 0)
                        pin = pin.Substring(0, pin.Length - 1);
                }
                else if (key.KeyChar >= '0' && key.KeyChar <= '9')
                {
                    pin += key.KeyChar;
                }
            }

            Console.WriteLine();

            if (pin.Length != 4)
                Console.WriteLine("PIN must contain exactly four digits.");

        } while (pin.Length != 4);

        customer.CustomerPin = pin;
        service.Customers.Add(customer);

        Console.WriteLine("Customer registered successfully.");
    }

    static void SearchVehicle()
    {
        Console.WriteLine("\n1. Search by ID");
        Console.WriteLine("2. Search by name");
        Console.WriteLine("3. Search by maximum price");

        switch (ReadInt("Enter choice: "))
        {
            case 1:
                service.SearchVehicle(ReadInt("Vehicle ID: "));
                break;

            case 2:
                service.SearchVehicle(ReadText("Vehicle name: "));
                break;

            case 3:
                service.SearchVehicle(ReadDecimal("Maximum price: "));
                break;

            default:
                Console.WriteLine("Invalid search option.");
                break;
        }
    }

    static void BookVehicle()
    {
        if (service.Customers.Count == 0)
        {
            Console.WriteLine("Register a customer first using option 4.");
            return;
        }

        service.DisplayMatches(
            service.Vehicles.Where(v => v.IsAvailable));

        int id = ReadInt("Vehicle ID: ");
        string name = ReadText("Registered customer name: ");
        int days = ReadInt("Rental days (1-30): ");

        if (!Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Rental days must be between 1 and 30.");
            return;
        }

        bool insurance = ReadInt("Insurance required (1 Yes / 0 No): ") == 1;
        decimal discount = ReadDecimal("Discount percentage: ");

        if (discount < 0 || discount > 100)
        {
            Console.WriteLine("Discount must be between 0 and 100.");
            return;
        }

        service.BookVehicle(
            id,
            name,
            rentalDays: days,
            insuranceRequired: insurance,
            discountPercentage: discount);
    }

    static void CalculateBill()
    {
        int id = ReadInt("Enter vehicle ID: ");
        Vehicle? vehicle = service.Vehicles.Find(v => v.VehicleId == id);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }

        int days = ReadInt("Enter rental days: ");

        if (!Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Rental days must be between 1 and 30.");
            return;
        }

        decimal price = vehicle.RentalPricePerDay;

        RentalService.DisplayRentalPrice(in price);

        RentalService.CalculateRentalBill(
            price,
            days,
            out decimal baseAmount,
            out decimal gst,
            out decimal finalAmount);

        Console.WriteLine("\nDaily-price-only bill:");
        Console.WriteLine($"Base Amount: Rs. {baseAmount:F2}");
        Console.WriteLine($"GST: Rs. {gst:F2}");
        Console.WriteLine($"Final Amount: Rs. {finalAmount:F2}");

        decimal subtotal = vehicle.CalculateRental(days);
        decimal vehicleGst = Vehicle.CalculateGST(subtotal);

        Console.WriteLine("\nVehicle-specific bill (including fixed charge):");
        Console.WriteLine($"Rental Subtotal: Rs. {subtotal:F2}");
        Console.WriteLine($"GST: Rs. {vehicleGst:F2}");
        Console.WriteLine($"Final Amount: Rs. {subtotal + vehicleGst:F2}");
    }

    static void DemonstrateConcepts()
    {
        Console.WriteLine("\n========== C# CONCEPT DEMONSTRATION ==========");

        // Implicit casting
        byte small = 10;
        int integer = small;
        long large = integer;
        double floating = integer;
        char letter = 'A';
        int characterCode = letter;

        Console.WriteLine($"Byte {small} -> Int {integer}");
        Console.WriteLine($"Int {integer} -> Long {large}");
        Console.WriteLine($"Int {integer} -> Double {floating}");
        Console.WriteLine($"Char {letter} -> Int {characterCode}");

        // Explicit casting
        double doubleValue = 45.89;
        decimal decimalValue = 99.75m;
        long longValue = 123456;
        int charValue = 66;

        Console.WriteLine($"Double {doubleValue} -> Int {(int)doubleValue}");
        Console.WriteLine($"Decimal {decimalValue} -> Int {(int)decimalValue}");
        Console.WriteLine($"Long {longValue} -> Int {(int)longValue}");
        Console.WriteLine($"Int {charValue} -> Char {(char)charValue}");

        // Upcasting and runtime polymorphism
        Vehicle car = service.Vehicles[0];
        Vehicle bike = service.Vehicles[2];
        Vehicle truck = service.Vehicles[4];

        Console.WriteLine("\nOverridden rental calculations for 2 days:");

        foreach (Vehicle vehicle in new[] { car, bike, truck })
        {
            Console.WriteLine(
                $"{vehicle.VehicleName}: Rs. {vehicle.CalculateRental(2):F2}");
        }

        // Safe downcasting
        if (car is Car carObject)
            Console.WriteLine($"Car seats: {carObject.NumberOfSeats}");

        if (bike is Bike bikeObject)
            Console.WriteLine($"Bike engine: {bikeObject.EngineCapacity} cc");

        if (truck is Truck truckObject)
            Console.WriteLine($"Truck wheels: {truckObject.NumberOfWheels}");

        // Static method overloading
        Console.WriteLine("\nCalculateBill overloads:");
        Console.WriteLine(RentalService.CalculateBill(1000m));
        Console.WriteLine(RentalService.CalculateBill(1000m, 2));
        Console.WriteLine(RentalService.CalculateBill(1000m, 2, 10m));

        // Non-static method overloading
        Console.WriteLine("\nSearch overloads:");
        service.SearchVehicle(101);
        service.SearchVehicle("Activa");
        service.SearchVehicle(500m);

        RentalService.DisplayBooking(1001, "Sample Customer");
        RentalService.DisplayBooking("Sample Customer", 1001);

        // Params with zero, two, three and five arguments
        Console.WriteLine("\nAdditional charges:");
        Console.WriteLine(RentalService.CalculateTotalAdditionalCharges());
        Console.WriteLine(RentalService.CalculateTotalAdditionalCharges(100m, 500m));
        Console.WriteLine(RentalService.CalculateTotalAdditionalCharges(100m, 500m, 200m));
        Console.WriteLine(RentalService.CalculateTotalAdditionalCharges(
            100m, 200m, 300m, 400m, 500m));

        // Constructor chaining and copy constructor demonstration
        Vehicle defaultVehicle = new Vehicle();
        Vehicle twoParameterVehicle = new Vehicle(901, "Demo Vehicle");
        Vehicle copiedVehicle = new Vehicle(service.Vehicles[0], 902);

        Console.WriteLine("\nConstructor demonstration:");
        Console.WriteLine($"Default ID: {defaultVehicle.VehicleId}");
        Console.WriteLine($"Demo ID: {twoParameterVehicle.VehicleId}");
        Console.WriteLine($"Copied ID: {copiedVehicle.VehicleId}");
        Console.WriteLine($"Copied Name: {copiedVehicle.VehicleName}");

        Console.WriteLine("\nReturning to main menu.");
    }
}