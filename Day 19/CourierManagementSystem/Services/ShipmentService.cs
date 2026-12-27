using CourierManagement.Models;
using CourierManagement.Exceptions;

namespace CourierManagement.Services;

public class ShipmentService
{
    private readonly Shipment?[] shipments = new Shipment?[100];
    private readonly Customer?[] customers = new Customer?[100];

    private int shipmentCount;
    private int customerCount;
    private int nextShipmentId = 1001;

    private DateTime bookingDay = DateTime.Today;
    private int dailyBookings;

    public string GenerateShipmentId()
    {
        return $"SH{nextShipmentId++}";
    }

    public void CheckBookingLimit()
    {
        if (bookingDay != DateTime.Today)
        {
            bookingDay = DateTime.Today;
            dailyBookings = 0;
        }

        if (dailyBookings >= 20)
            throw new DeliveryLimitExceededException(
                "Daily shipment booking limit exceeded.");

        if (shipmentCount >= shipments.Length)
            throw new ArgumentException("Shipment storage is full.");
    }

    public void RegisterCustomer(Customer customer)
    {
        if (customerCount >= customers.Length)
            throw new ArgumentException("Customer storage is full.");

        customers[customerCount++] = customer;
    }

    public int NextCustomerId => customerCount + 1;

    public void AddShipment(Shipment shipment)
    {
        CheckBookingLimit();
        shipments[shipmentCount++] = shipment;
        dailyBookings++;
    }

    public Shipment FindShipment(string id)
    {
        for (int i = 0; i < shipmentCount; i++)
        {
            if (string.Equals(shipments[i]!.ShipmentId, id,
                    StringComparison.OrdinalIgnoreCase))
                return shipments[i]!;
        }

        throw new ShipmentNotFoundException(
            "Shipment not found. Please enter a valid shipment ID.");
    }

    public void DisplayAllShipments()
    {
        if (shipmentCount == 0)
        {
            Console.WriteLine("No shipments booked.");
            return;
        }

        for (int i = 0; i < shipmentCount; i++)
            shipments[i]!.DisplayShipmentDetails();
    }

    // Early binding: method overloading
    public decimal CalculateCharge(double weight)
    {
        if (!double.IsFinite(weight) || weight <= 0 || weight > 50)
            throw new InvalidWeightException(
                "Package weight must be greater than 0 and not exceed 50 kg.");

        return (decimal)weight * 50m;
    }

    public decimal CalculateCharge(double weight, double distance)
    {
        if (!double.IsFinite(distance) || distance <= 0)
            throw new ArgumentException("Distance must be positive.");

        return CalculateCharge(weight);
    }

    public decimal CalculateCharge(
        double weight, double distance, decimal insuranceCharge)
    {
        if (insuranceCharge < 0)
            throw new ArgumentException("Insurance cannot be negative.");

        return CalculateCharge(weight, distance) + insuranceCharge;
    }

    public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
        CalculateShipmentBill(
            decimal deliveryCharge,
            decimal insuranceCharge,
            decimal customsCharge)
    {
        if (deliveryCharge < 0 || insuranceCharge < 0 || customsCharge < 0)
            throw new ArgumentException("Charges cannot be negative.");

        decimal subtotal = deliveryCharge + insuranceCharge + customsCharge;
        decimal gst = Math.Round(subtotal * 0.18m, 2);
        return (subtotal, gst, subtotal + gst);
    }

    public (int TotalShipments, int DeliveredShipments,
            int PendingShipments, int CancelledShipments)
        GetShipmentStatistics()
    {
        int delivered = 0;
        int cancelled = 0;

        for (int i = 0; i < shipmentCount; i++)
        {
            if (shipments[i]!.DeliveryStatus == "Delivered")
                delivered++;

            if (shipments[i]!.DeliveryStatus == "Cancelled")
                cancelled++;
        }

        return (shipmentCount, delivered,
            shipmentCount - delivered - cancelled, cancelled);
    }

    public void DisplayTrackingInformation(dynamic information)
    {
        object? value = information;
        Console.WriteLine($"Value : {value}");
        Console.WriteLine($"Runtime Type : {value?.GetType().Name ?? "null"}");
    }
}