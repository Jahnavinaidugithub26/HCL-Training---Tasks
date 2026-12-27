class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }

    public Bike(int id, string name, decimal price,
        int engineCapacity, bool helmetAvailable, decimal mileage)
        : base(id, name, price)
    {
        EngineCapacity = engineCapacity;
        HelmetAvailable = helmetAvailable;
        Mileage = mileage;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 100m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine("Type: Bike");
        Console.WriteLine($"Engine Capacity: {EngineCapacity} cc");
        Console.WriteLine($"Helmet Available: {HelmetAvailable}");
        Console.WriteLine($"Mileage: {Mileage} km/l");
    }
}