class Truck : Vehicle
{
    public decimal LoadingCapacity { get; set; }
    public int NumberOfWheels { get; set; }
    public decimal MaximumLoad { get; set; }

    public Truck(int id, string name, decimal price,
        decimal loadingCapacity, int wheels, decimal maximumLoad)
        : base(id, name, price)
    {
        LoadingCapacity = loadingCapacity;
        NumberOfWheels = wheels;
        MaximumLoad = maximumLoad;
    }

    public override decimal CalculateRental(int days)
    {
        return base.CalculateRental(days) + 1000m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine("Type: Truck");
        Console.WriteLine($"Loading Capacity: {LoadingCapacity} tonnes");
        Console.WriteLine($"Number of Wheels: {NumberOfWheels}");
        Console.WriteLine($"Maximum Load: {MaximumLoad} tonnes");
    }
}