using CourierManagement.Interfaces;

namespace CourierManagement.Services;

public class DeliveryService
{
    public void Track(ITrackable shipment)
    {
        shipment.TrackShipment();
        Console.WriteLine($"Current Location : {shipment.GetCurrentLocation()}");
    }

    public void Deliver(IDeliverable shipment)
    {
        shipment.DeliverShipment();
        Console.WriteLine("Shipment delivered successfully.");
    }

    public void UpdateStatus(IDeliverable shipment, string status)
    {
        shipment.UpdateDeliveryStatus(status);
    }

    public decimal GetInsurance(IInsurable shipment)
    {
        shipment.DisplayInsuranceDetails();
        return shipment.CalculateInsurance();
    }
}