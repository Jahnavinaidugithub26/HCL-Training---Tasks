using CourierManagement.Interfaces;

namespace CourierManagement.Models;

public class ExpressShipment :
    DomesticShipment, ITrackable, IDeliverable, IInsurable
{
    public string PriorityLevel { get; }
    public int ExpectedDeliveryHours { get; }
    public bool InsuranceRequired { get; }

    public ExpressShipment(
        string id, string sender, string receiver,
        string source, string destination, double weight,
        PackageDimensions dimensions, double distance, string state,
        string priority, int hours, bool insuranceRequired)
        : base(id, sender, receiver, source, destination, weight,
               dimensions, distance, state)
    {
        if (hours <= 0 || string.IsNullOrWhiteSpace(priority))
            throw new ArgumentException("Invalid express delivery details.");

        PriorityLevel = priority;
        ExpectedDeliveryHours = hours;
        InsuranceRequired = insuranceRequired;
    }

    public override decimal CalculateDeliveryCharge()
    {
        return base.CalculateDeliveryCharge() + 200m;
    }

    public override void DisplayShipmentDetails()
    {
        base.DisplayShipmentDetails();
        Console.WriteLine($"Priority Level : {PriorityLevel}");
        Console.WriteLine($"Expected Delivery Hours : {ExpectedDeliveryHours}");
    }

    public void TrackShipment()
    {
        Console.WriteLine(Tracking);
    }

    public string GetCurrentLocation()
    {
        return Tracking.CurrentLocation;
    }

    public void DeliverShipment()
    {
        UpdateDeliveryStatus("Delivered");
    }

    public decimal CalculateInsurance()
    {
        return InsuranceRequired ? (decimal)Weight * 10m : 0m;
    }

    public void DisplayInsuranceDetails()
    {
        Console.WriteLine($"Insurance Charge : Rs. {CalculateInsurance():F2}");
    }
}