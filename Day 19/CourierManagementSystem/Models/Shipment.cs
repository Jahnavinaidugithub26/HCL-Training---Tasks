using CourierManagement.Exceptions;

namespace CourierManagement.Models;

public class Shipment
{
    public string ShipmentId { get; }
    public string SenderName { get; }
    public string ReceiverName { get; }
    public string Source { get; }
    public string Destination { get; }
    public double Weight { get; }
    public DateTime BookingDate { get; }
    public string DeliveryStatus { get; private set; } = "Booked";
    public PackageDimensions Dimensions { get; }

    public TrackingDetails Tracking { get; private set; }

    public Shipment(
        string shipmentId,
        string senderName,
        string receiverName,
        string source,
        string destination,
        double weight,
        PackageDimensions dimensions)
    {
        if (!double.IsFinite(weight) || weight <= 0 || weight > 50)
            throw new InvalidWeightException(
                "Package weight must be greater than 0 and not exceed 50 kg.");

        if (string.IsNullOrWhiteSpace(source) ||
            string.IsNullOrWhiteSpace(destination) ||
            string.Equals(source.Trim(), destination.Trim(),
                StringComparison.OrdinalIgnoreCase))
            throw new InvalidDestinationException(
                "Please provide a valid shipment destination.");

        if (string.IsNullOrWhiteSpace(senderName) ||
            string.IsNullOrWhiteSpace(receiverName))
            throw new ArgumentException("Sender and receiver names are required.");

        ShipmentId = shipmentId;
        SenderName = senderName;
        ReceiverName = receiverName;
        Source = source.Trim();
        Destination = destination.Trim();
        Weight = weight;
        Dimensions = dimensions;
        BookingDate = DateTime.Now;

        Tracking = new TrackingDetails(
            ShipmentId, Source, DeliveryStatus, DateTime.Now);
    }

    public virtual decimal CalculateDeliveryCharge()
    {
        return (decimal)Weight * 50m;
    }

    public virtual void DisplayShipmentDetails()
    {
        Console.WriteLine("========================================");
        Console.WriteLine("SHIPMENT BOOKING DETAILS");
        Console.WriteLine($"Shipment ID : {ShipmentId}");
        Console.WriteLine($"Sender Name : {SenderName}");
        Console.WriteLine($"Receiver Name : {ReceiverName}");
        Console.WriteLine($"Shipment Type : {GetType().Name}");
        Console.WriteLine($"Source : {Source}");
        Console.WriteLine($"Destination : {Destination}");
        Console.WriteLine($"Package Weight : {Weight} kg");
        Console.WriteLine($"Booking Date : {BookingDate:dd-MM-yyyy}");
        Console.WriteLine($"Delivery Status : {DeliveryStatus}");
    }

    public virtual void UpdateDeliveryStatus(string status)
    {
        string[] validStatuses =
        {
            "Booked", "In Transit", "Out for Delivery",
            "Delivered", "Cancelled"
        };

        if (!validStatuses.Contains(status))
            throw new ArgumentException("Invalid delivery status.");

        if (DeliveryStatus == "Delivered" || DeliveryStatus == "Cancelled")
            throw new ArgumentException("This shipment is already closed.");

        DeliveryStatus = status;

        string location = status switch
        {
            "Delivered" => Destination,
            "In Transit" => $"In transit from {Source}",
            "Out for Delivery" => Destination,
            _ => Tracking.CurrentLocation
        };

        Tracking = Tracking with
        {
            CurrentLocation = location,
            DeliveryStatus = status,
            UpdatedDate = DateTime.Now
        };
    }
}