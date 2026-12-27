class Rental
{
    public int BookingId { get; }
    public Customer Customer { get; }
    public Vehicle Vehicle { get; }
    public int RentalDays { get; }
    public decimal DiscountPercentage { get; }
    public bool InsuranceRequired { get; }
    public bool IsReturned { get; private set; }

    public decimal BaseAmount { get; }
    public decimal VehicleExtraCharge { get; }
    public decimal InsuranceCharge { get; }
    public decimal Subtotal =>
        BaseAmount + VehicleExtraCharge + InsuranceCharge;
    public decimal DiscountAmount =>
        Subtotal * DiscountPercentage / 100m;
    public decimal TaxableAmount => Subtotal - DiscountAmount;
    public decimal GSTAmount => Vehicle.CalculateGST(TaxableAmount);
    public decimal TotalRentalAmount => TaxableAmount + GSTAmount;

    public Rental(int bookingId, Customer customer, Vehicle vehicle,
        int days, bool insuranceRequired, decimal discountPercentage)
    {
        BookingId = bookingId;
        Customer = customer;
        Vehicle = vehicle;
        RentalDays = days;
        InsuranceRequired = insuranceRequired;
        DiscountPercentage = discountPercentage;

        BaseAmount = vehicle.RentalPricePerDay * days;
        VehicleExtraCharge = vehicle.CalculateRental(days) - BaseAmount;
        InsuranceCharge = insuranceRequired ? 500m : 0m;
    }

    public void MarkReturned()
    {
        IsReturned = true;
        Vehicle.ReturnVehicle();
    }

    public void DisplayInvoice()
    {
        Console.WriteLine("\n========== RENTAL INVOICE ==========");
        Console.WriteLine($"Booking ID: {BookingId}");
        Console.WriteLine($"Customer: {Customer.CustomerName}");
        Console.WriteLine($"Vehicle: {Vehicle.VehicleName}");
        Console.WriteLine($"Rental Days: {RentalDays}");
        Console.WriteLine($"Base Rental Amount: Rs. {BaseAmount:F2}");
        Console.WriteLine($"Vehicle Charge: Rs. {VehicleExtraCharge:F2}");
        Console.WriteLine($"Insurance Charge: Rs. {InsuranceCharge:F2}");
        Console.WriteLine($"Subtotal: Rs. {Subtotal:F2}");
        Console.WriteLine($"Discount ({DiscountPercentage}%): Rs. {DiscountAmount:F2}");
        Console.WriteLine($"Taxable Amount: Rs. {TaxableAmount:F2}");
        Console.WriteLine($"GST (18%): Rs. {GSTAmount:F2}");
        Console.WriteLine($"Final Rental Amount: Rs. {TotalRentalAmount:F2}");
        Console.WriteLine($"Status: {(IsReturned ? "Returned" : "Booked")}");
    }
}