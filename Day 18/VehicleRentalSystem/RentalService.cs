class RentalService
{
    public List<Vehicle> Vehicles { get; } = new();
    public List<Customer> Customers { get; } = new();
    public List<Rental> Rentals { get; } = new();

    private int nextBookingId = 1001;

    public void AddVehicle(Vehicle vehicle)
    {
        if (Vehicles.Any(v => v.VehicleId == vehicle.VehicleId))
        {
            Console.WriteLine("Vehicle ID already exists.");
            return;
        }

        Vehicles.Add(vehicle);
        Console.WriteLine("Vehicle added successfully.");
    }

    public static Customer RegisterCustomer(
        string customerName, string email, string phoneNumber,
        int age, string city)
    {
        return new Customer(customerName, email, phoneNumber, age, city);
    }

    public static void DisplayRentalPrice(in decimal price)
    {
        Console.WriteLine($"Rental Price Per Day: Rs. {price:F2}");
        // price cannot be reassigned because it is an in parameter.
    }

    public static void CalculateRentalBill(decimal price, int days,
        out decimal baseAmount, out decimal gst, out decimal finalAmount)
    {
        baseAmount = price * days;
        gst = Vehicle.CalculateGST(baseAmount);
        finalAmount = baseAmount + gst;
    }

    public static decimal CalculateTotalAdditionalCharges(
        params decimal[] charges)
    {
        decimal total = 0m;
        foreach (decimal charge in charges)
            total += charge;
        return total;
    }

    // Static method overloading
    public static decimal CalculateBill(decimal price)
    {
        return CalculateBill(price, 1, 0m);
    }

    public static decimal CalculateBill(decimal price, int days)
    {
        return CalculateBill(price, days, 0m);
    }

    public static decimal CalculateBill(decimal price, int days,
        decimal discount)
    {
        decimal subtotal = price * days;
        decimal discounted = subtotal - subtotal * discount / 100m;
        return discounted + Vehicle.CalculateGST(discounted);
    }

    // Non-static method overloading
    public void SearchVehicle(int vehicleId)
    {
        DisplayMatches(Vehicles.Where(v => v.VehicleId == vehicleId));
    }

    public void SearchVehicle(string vehicleName)
    {
        DisplayMatches(Vehicles.Where(v => v.VehicleName.Contains(
            vehicleName, StringComparison.OrdinalIgnoreCase)));
    }

    public void SearchVehicle(decimal maximumRentalPrice)
    {
        DisplayMatches(Vehicles.Where(v =>
            v.RentalPricePerDay <= maximumRentalPrice));
    }

    public void DisplayMatches(IEnumerable<Vehicle> vehicles)
    {
        bool found = false;
        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.DisplayVehicleDetails();
            Console.WriteLine("---------------------------");
            found = true;
        }

        if (!found)
            Console.WriteLine("No matching vehicles found.");
    }

    public static void DisplayBooking(int bookingId, string customerName)
    {
        Console.WriteLine($"Booking {bookingId}: {customerName}");
    }

    public static void DisplayBooking(string customerName, int bookingId)
    {
        DisplayBooking(bookingId, customerName);
    }

    public void BookVehicle(int vehicleId, string customerName,
        int rentalDays = 1, bool insuranceRequired = false,
        decimal discountPercentage = 0m)
    {
        Vehicle? vehicle = Vehicles.Find(v => v.VehicleId == vehicleId);
        Customer? customer = Customers.Find(c => c.CustomerName.Equals(
            customerName, StringComparison.OrdinalIgnoreCase));

        if (vehicle == null || customer == null)
        {
            Console.WriteLine("Vehicle or customer not found.");
            return;
        }

        if (!vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle is already rented.");
            return;
        }

        if (!Vehicle.ValidateRentalDays(rentalDays) ||
            discountPercentage < 0 || discountPercentage > 100)
        {
            Console.WriteLine("Invalid duration or discount.");
            return;
        }

        Rental rental = new Rental(nextBookingId, customer, vehicle,
            rentalDays, insuranceRequired, discountPercentage);

        if (!vehicle.RentVehicle())
            return;

        nextBookingId++;
        Rentals.Add(rental);
        Vehicle.totalBookings++;
        Vehicle.totalRevenue += rental.TotalRentalAmount;

        rental.DisplayInvoice();
        Console.WriteLine("Vehicle Booked Successfully!");
    }

    public void ReturnVehicle(int bookingId)
    {
        Rental? rental = Rentals.Find(r =>
            r.BookingId == bookingId && !r.IsReturned);

        if (rental == null)
        {
            Console.WriteLine("Active booking not found.");
            return;
        }

        rental.MarkReturned();
        Console.WriteLine("Vehicle returned successfully.");
    }

    public void DisplayBookingHistory()
    {
        if (Rentals.Count == 0)
            Console.WriteLine("No bookings available.");

        foreach (Rental rental in Rentals)
            rental.DisplayInvoice();
    }
}