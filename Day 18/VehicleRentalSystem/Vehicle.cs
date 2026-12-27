using System;

class Vehicle
{
    private int vehicleId;
    private decimal rentalPricePerDay;
    protected bool isAvailable;

    public string VehicleName { get; set; }
    public string VehicleColor { get; set; }
    public string RegistrationNumber { get; init; } = "";

    public int VehicleId => vehicleId;
    public bool IsAvailable => isAvailable;

    public static string companyName;
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;

    public const decimal GST_RATE = 18m;
    public const int MAX_RENTAL_DAYS = 30;

    public readonly DateTime registrationDate;

    static Vehicle()
    {
        companyName = "ABC Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0m;

        Console.WriteLine("Vehicle class initialized.");
    }

    public decimal RentalPricePerDay
    {
        get => rentalPricePerDay;
        set
        {
            if (value > 0)
                rentalPricePerDay = value;
            else
                Console.WriteLine("Rental price must be positive.");
        }
    }

    public Vehicle() : this(0, "Unknown", 1m)
    {
        Console.WriteLine("Parameterless constructor.");
    }

    public Vehicle(int vehicleId, string vehicleName)
        : this(vehicleId, vehicleName, 1m)
    {
        Console.WriteLine("Two-parameter constructor.");
    }

    public Vehicle(int vehicleId, string vehicleName,
        decimal rentalPricePerDay)
    {
        this.vehicleId = vehicleId;
        this.VehicleName = vehicleName;
        this.RentalPricePerDay = rentalPricePerDay;
        VehicleColor = "Unknown";
        isAvailable = true;
        registrationDate = DateTime.Now;
        totalVehicles++;

        Console.WriteLine("Vehicle constructor.");
    }

    public Vehicle(Vehicle existing, int newVehicleId)
        : this(newVehicleId, existing.VehicleName,
            existing.RentalPricePerDay)
    {
        VehicleColor = existing.VehicleColor;
        Console.WriteLine("Copy constructor.");
    }

    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine($"Vehicle ID: {VehicleId}");
        Console.WriteLine($"Vehicle Name: {VehicleName}");
        Console.WriteLine($"Color: {VehicleColor}");
        Console.WriteLine($"Registration: {RegistrationNumber}");
        Console.WriteLine($"Price/Day: Rs. {RentalPricePerDay:F2}");
        Console.WriteLine($"Availability: {(isAvailable ? "Available" : "Rented")}");
    }

    public virtual decimal CalculateRental(int days)
    {
        return RentalPricePerDay * days;
    }

    public bool RentVehicle()
    {
        if (!isAvailable)
            return false;

        isAvailable = false;
        return true;
    }

    public void ReturnVehicle()
    {
        isAvailable = true;
    }

    public void UpdateRentalPrice(decimal price)
    {
        this.RentalPricePerDay = price;
    }

    public static decimal CalculateGST(decimal amount)
    {
        return amount * GST_RATE / 100m;
    }

    public static bool ValidateRentalDays(int days)
    {
        return days >= 1 && days <= MAX_RENTAL_DAYS;
    }

    public static void DisplayCompanyDetails()
    {
        Console.WriteLine($"Company: {companyName}");
    }

    public static void DisplayStatistics()
    {
        Console.WriteLine($"Total Vehicles: {totalVehicles}");
        Console.WriteLine($"Total Bookings: {totalBookings}");
        Console.WriteLine($"Total Revenue: Rs. {totalRevenue:F2}");
    }
}