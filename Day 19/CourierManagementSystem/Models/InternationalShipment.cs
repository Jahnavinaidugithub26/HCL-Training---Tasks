using CourierManagement.Interfaces;

namespace CourierManagement.Models;

public class InternationalShipment :
    Shipment, ITrackable, IInsurable, IDeliverable
{
    public string DestinationCountry { get; }
    public decimal CustomsCharge { get; }
    public decimal InternationalShippingCharge { get; }
    public bool InsuranceRequired { get; }

    public InternationalShipment(
        string id, string sender, string receiver,
        string source, string destination, double weight,
        PackageDimensions dimensions, string country,
        decimal customsCharge, bool insuranceRequired)
        : base(id, sender, receiver, source, destination, weight, dimensions)
    {
        if (string.IsNullOrWhiteSpace(country) || customsCharge < 0)
            throw new ArgumentException("Invalid country or customs charge.");

        DestinationCountry = country;
        CustomsCharge = customsCharge;
        InternationalShippingCharge = (decimal)weight * 500m;
        InsuranceRequired = insuranceRequired;
    }

    public override decimal CalculateDeliveryCharge()
    {
        return InternationalShippingCharge + CustomsCharge;
    }

    public override void DisplayShipmentDetails()
    {
        base.DisplayShipmentDetails();
        Console.WriteLine($"Destination Country : {DestinationCountry}");
        Console.WriteLine($"Customs Charge : Rs. {CustomsCharge:F2}");
        Console.WriteLine(
            $"International Shipping Charge : Rs. {InternationalShippingCharge:F2}");
    }

    public void TrackShipment()
    {
        Console.WriteLine(Tracking);
    }

    public string GetCurrentLocation()
    {
        return Tracking.CurrentLocation;
    }

    public decimal CalculateInsurance()
    {
        return InsuranceRequired ? (decimal)Weight * 10m : 0m;
    }

    public void DisplayInsuranceDetails()
    {
        Console.WriteLine($"Insurance Charge : Rs. {CalculateInsurance():F2}");
    }

    public void DeliverShipment()
    {
        UpdateDeliveryStatus("Delivered");
    }
}