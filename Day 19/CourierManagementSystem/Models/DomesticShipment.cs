namespace CourierManagement.Models;

public class DomesticShipment : Shipment
{
    public double Distance { get; }
    public string State { get; }

    public DomesticShipment(
        string id, string sender, string receiver,
        string source, string destination, double weight,
        PackageDimensions dimensions, double distance, string state)
        : base(id, sender, receiver, source, destination, weight, dimensions)
    {
        if (!double.IsFinite(distance) || distance <= 0 ||
            string.IsNullOrWhiteSpace(state))
            throw new ArgumentException("Enter a valid distance and state.");

        Distance = distance;
        State = state;
    }

    public override decimal CalculateDeliveryCharge()
    {
        return base.CalculateDeliveryCharge();
    }

    public override void DisplayShipmentDetails()
    {
        base.DisplayShipmentDetails();
        Console.WriteLine($"Distance : {Distance} km");
        Console.WriteLine($"State : {State}");
    }
}