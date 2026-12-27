class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; }
    public bool IsACAvailable { get; set; }

    public Car(int id, string name, decimal price,
        int seats, string fuelType, bool acAvailable)
        : base(id, name, price)
    {
        NumberOfSeats = seats;
        FuelType = fuelType;
        IsACAvailable = acAvailable;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 500m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"Type: Car");
        Console.WriteLine($"Seats: {NumberOfSeats}");
        Console.WriteLine($"Fuel Type: {FuelType}");
        Console.WriteLine($"AC Available: {IsACAvailable}");
    }
}