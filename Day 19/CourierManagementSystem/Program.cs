using CourierManagement.Models;
using CourierManagement.Interfaces;
using CourierManagement.Services;
using CourierManagement.Exceptions;
using CourierManagement.Utilities;
using Microsoft.CSharp.RuntimeBinder;

class Program
{
    static readonly ShipmentService service = new();
    static readonly DeliveryService delivery = new();

    static void Main()
    {
        DemonstrateModernTypes();

        while (true)
        {
            DisplayMenu();
            int choice = InputHelper.ReadChoice("Enter your choice: ", 1, 12);

            try
            {
                switch (choice)
                {
                    case 1:
                        RegisterCustomer();
                        break;

                    case 2:
                    case 3:
                    case 4:
                        BookShipment(choice);
                        break;

                    case 5:
                        service.DisplayAllShipments();
                        break;

                    case 6:
                        TrackShipment();
                        break;

                    case 7:
                        CalculateCharges();
                        break;

                    case 8:
                        CalculateDimensions();
                        break;

                    case 9:
                        UpdateStatus();
                        break;

                    case 10:
                        CancelShipment();
                        break;

                    case 11:
                        DisplayStatistics();
                        break;

                    case 12:
                        Console.WriteLine("Thank you for using Courier Management System.");
                        return;
                }
            }
            catch (InvalidWeightException ex)
            {
                Console.WriteLine($"InvalidWeightException: {ex.Message}");
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine($"ShipmentNotFoundException: {ex.Message}");
            }
            catch (InvalidDestinationException ex)
            {
                Console.WriteLine($"InvalidDestinationException: {ex.Message}");
            }
            catch (DeliveryLimitExceededException ex)
            {
                Console.WriteLine($"DeliveryLimitExceededException: {ex.Message}");
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine($"Invalid input: {ex.Message}");
            }
            catch (OverflowException)
            {
                Console.WriteLine("The entered number is too large.");
            }
            finally
            {
                Console.WriteLine("Operation completed.\n");
            }
        }
    }

    static void DisplayMenu()
    {
        Console.WriteLine("========================================");
        Console.WriteLine("      COURIER AND LOGISTICS SYSTEM");
        Console.WriteLine("========================================");
        Console.WriteLine("1. Register Customer");
        Console.WriteLine("2. Book Domestic Shipment");
        Console.WriteLine("3. Book International Shipment");
        Console.WriteLine("4. Book Express Shipment");
        Console.WriteLine("5. Display All Shipments");
        Console.WriteLine("6. Track Shipment");
        Console.WriteLine("7. Calculate Delivery Charges");
        Console.WriteLine("8. Calculate Package Dimensions");
        Console.WriteLine("9. Update Delivery Status");
        Console.WriteLine("10. Cancel Shipment");
        Console.WriteLine("11. Display Shipment Statistics");
        Console.WriteLine("12. Exit");
    }

    static void RegisterCustomer()
    {
        string name = InputHelper.ReadText("Enter Customer Name: ");
        string email = InputHelper.ReadText("Enter Email: ");
        string phone = InputHelper.ReadText("Enter Phone Number: ");
        string address = InputHelper.ReadText("Enter Address: ");

        Customer customer = new(
            service.NextCustomerId, name, email, phone, address);

        service.RegisterCustomer(customer);

        Console.WriteLine($"Customer Registered: {customer}");
    }

    static void BookShipment(int type)
    {
        service.CheckBookingLimit();

        string sender = InputHelper.ReadText("Enter Sender Name: ");
        string receiver = InputHelper.ReadText("Enter Receiver Name: ");
        string source = InputHelper.ReadText("Enter Source: ");
        string destination = InputHelper.ReadDestination(source);
        double weight = InputHelper.ReadWeight();
        PackageDimensions dimensions = InputHelper.ReadDimensions();

        Shipment shipment;

        if (type == 3)
        {
            string country = InputHelper.ReadText("Enter Destination Country: ");
            decimal customs = InputHelper.ReadAmount("Enter Customs Charge: ");
            bool insurance = InputHelper.ReadYesNo("Add Insurance");

            shipment = new InternationalShipment(
                service.GenerateShipmentId(), sender, receiver,
                source, destination, weight, dimensions,
                country, customs, insurance);
        }
        else
        {
            double distance = InputHelper.ReadNumber("Enter Distance (km): ");
            string state = InputHelper.ReadText("Enter Destination State: ");

            if (type == 2)
            {
                shipment = new DomesticShipment(
                    service.GenerateShipmentId(), sender, receiver,
                    source, destination, weight, dimensions, distance, state);
            }
            else
            {
                string priority = InputHelper.ReadText("Enter Priority Level: ");
                int hours = InputHelper.ReadChoice(
                    "Enter Expected Delivery Hours: ", 1, 8760);
                bool insurance = InputHelper.ReadYesNo("Add Insurance");

                shipment = new ExpressShipment(
                    service.GenerateShipmentId(), sender, receiver,
                    source, destination, weight, dimensions, distance, state,
                    priority, hours, insurance);
            }
        }

        // Runtime polymorphism through a Shipment reference.
        decimal totalDelivery = shipment.CalculateDeliveryCharge();

        decimal customsCharge = shipment is InternationalShipment international
            ? international.CustomsCharge : 0m;

        decimal insuranceCharge = shipment is IInsurable insurable
            ? insurable.CalculateInsurance() : 0m;

        // Customs is already included in the international override.
        decimal baseDelivery = totalDelivery - customsCharge;
        decimal expressCharge = shipment is ExpressShipment ? 200m : 0m;

        var bill = service.CalculateShipmentBill(
            baseDelivery, insuranceCharge, customsCharge);

        service.AddShipment(shipment);
        shipment.DisplayShipmentDetails();

        Console.WriteLine("========================================");
        Console.WriteLine("SHIPMENT INVOICE");
        Console.WriteLine($"Base Delivery Charge : Rs. {baseDelivery - expressCharge:F2}");

        if (expressCharge > 0)
            Console.WriteLine($"Express Charge : Rs. {expressCharge:F2}");

        if (customsCharge > 0)
            Console.WriteLine($"Customs Charge : Rs. {customsCharge:F2}");

        Console.WriteLine($"Insurance Charge : Rs. {insuranceCharge:F2}");
        Console.WriteLine($"Subtotal : Rs. {bill.Subtotal:F2}");
        Console.WriteLine($"GST (18%) : Rs. {bill.GSTAmount:F2}");
        Console.WriteLine($"Final Amount : Rs. {bill.FinalAmount:F2}");
        Console.WriteLine("Shipment Booked Successfully!");
    }

    static void TrackShipment()
    {
        Shipment shipment = GetShipment();

        if (shipment is ITrackable trackable)
            delivery.Track(trackable);
        else
            Console.WriteLine(shipment.Tracking);
    }

    static Shipment GetShipment()
    {
        string id = InputHelper.ReadText("Enter Shipment ID: ");
        return service.FindShipment(id);
    }

    static void CalculateCharges()
    {
        double weight = InputHelper.ReadWeight();
        double distance = InputHelper.ReadNumber("Enter Distance (km): ");
        decimal insurance = InputHelper.ReadAmount("Enter Insurance Charge: ");

        // Compile-time method overloading.
        Console.WriteLine($"Weight Only : Rs. {service.CalculateCharge(weight):F2}");
        Console.WriteLine(
            $"Weight and Distance : Rs. {service.CalculateCharge(weight, distance):F2}");
        Console.WriteLine(
            $"Including Insurance : Rs. {service.CalculateCharge(weight, distance, insurance):F2}");

        var bill = service.CalculateShipmentBill(
            service.CalculateCharge(weight, distance), insurance, 0m);

        var (subtotal, gst, finalAmount) = bill;
        Console.WriteLine($"Subtotal : Rs. {subtotal:F2}");
        Console.WriteLine($"GST : Rs. {gst:F2}");
        Console.WriteLine($"Final Amount : Rs. {finalAmount:F2}");
    }

    static void CalculateDimensions()
    {
        PackageDimensions original = InputHelper.ReadDimensions();
        PackageDimensions copy = original;
        copy.Length += 10;

        Console.WriteLine("Original Dimensions:");
        original.DisplayDimensions();

        Console.WriteLine("Copied Dimensions:");
        copy.DisplayDimensions();

        IMeasurable measurable = original;
        Console.WriteLine($"Interface Volume : {measurable.CalculateVolume():F2} cm³");
    }

    static void UpdateStatus()
    {
        Shipment shipment = GetShipment();

        Console.WriteLine("1. Booked");
        Console.WriteLine("2. In Transit");
        Console.WriteLine("3. Out for Delivery");
        Console.WriteLine("4. Delivered");

        string[] statuses =
        {
            "Booked", "In Transit", "Out for Delivery", "Delivered"
        };

        int choice = InputHelper.ReadChoice("Select Status: ", 1, 4);

        if (shipment is IDeliverable deliverable)
        {
            if (choice == 4)
                delivery.Deliver(deliverable);
            else
                delivery.UpdateStatus(deliverable, statuses[choice - 1]);
        }
        else
        {
            shipment.UpdateDeliveryStatus(statuses[choice - 1]);
        }

        Console.WriteLine($"Delivery Status: {shipment.DeliveryStatus}");
    }

    static void CancelShipment()
    {
        Shipment shipment = GetShipment();
        shipment.UpdateDeliveryStatus("Cancelled");
        Console.WriteLine("Shipment cancelled successfully.");
    }

    static void DisplayStatistics()
    {
        var stats = service.GetShipmentStatistics();

        Console.WriteLine($"Total Shipments : {stats.TotalShipments}");
        Console.WriteLine($"Delivered Shipments : {stats.DeliveredShipments}");
        Console.WriteLine($"Pending Shipments : {stats.PendingShipments}");
        Console.WriteLine($"Cancelled Shipments : {stats.CancelledShipments}");

        var (total, delivered, pending, cancelled) = stats;

        Console.WriteLine("Tuple Deconstruction:");
        Console.WriteLine($"{total}, {delivered}, {pending}, {cancelled}");
    }

    static void DemonstrateModernTypes()
    {
        Console.WriteLine("========================================");
        Console.WriteLine("C# CONCEPT DEMONSTRATION");
        Console.WriteLine("========================================");

        Customer customer1 = new(
            1, "Ravi Kumar", "ravi@example.com",
            "9876543210", "Vijayawada");

        Customer customer2 = new(
            1, "Ravi Kumar", "ravi@example.com",
            "9876543210", "Vijayawada");

        Console.WriteLine($"Customer 1: {customer1.CustomerName}, {customer1.Address}");
        Console.WriteLine($"Customer 2: {customer2.CustomerName}, {customer2.Address}");
        Console.WriteLine($"Record Equality: {customer1 == customer2}");

        Customer updated = customer1 with { Address = "Hyderabad" };

        Console.WriteLine($"Original Address: {customer1.Address}");
        Console.WriteLine($"Updated Address: {updated.Address}");
        Console.WriteLine($"Record ToString: {customer1.ToString()}");

        PackageDimensions original = new(50, 40, 30);
        PackageDimensions copied = original;
        copied.Length = 60;

        Console.WriteLine("\nOriginal Dimensions:");
        original.DisplayDimensions();
        Console.WriteLine("Copied Dimensions:");
        copied.DisplayDimensions();

        var bill = service.CalculateShipmentBill(1000m, 200m, 300m);
        var (subtotal, gst, finalAmount) = bill;

        Console.WriteLine($"\nSubtotal : Rs. {subtotal:F2}");
        Console.WriteLine($"GST Amount : Rs. {gst:F2}");
        Console.WriteLine($"Final Amount : Rs. {finalAmount:F2}");

        Console.WriteLine("\nDynamic Type Demonstration:");
        dynamic value = 1001;
        service.DisplayTrackingInformation(value);

        value = "SH1001";
        service.DisplayTrackingInformation(value);

        value = new TrackingDetails(
            "SH1001", "Vijayawada", "Booked", DateTime.Now);
        service.DisplayTrackingInformation(value);

        value = true;
        service.DisplayTrackingInformation(value);

        try
        {
            Console.WriteLine(value.NonExistentMember());
        }
        catch (RuntimeBinderException ex)
        {
            Console.WriteLine($"Runtime binding error handled: {ex.Message}");
        }

        // var has a compile-time type; dynamic can change runtime type.
        var fixedType = 10;
        Console.WriteLine($"var runtime type: {fixedType.GetType().Name}");

        Console.WriteLine("\nRuntime Polymorphism Demonstration:");

        Shipment[] examples =
        {
            new DomesticShipment(
                "DEMO1", "Ravi Kumar", "Sai Kumar",
                "Vijayawada", "Hyderabad", 10, original, 275, "Telangana"),

            new InternationalShipment(
                "DEMO2", "Ravi Kumar", "John",
                "Vijayawada", "London", 10, original, "UK", 300, true),

            new ExpressShipment(
                "DEMO3", "Ravi Kumar", "Sai Kumar",
                "Vijayawada", "Hyderabad", 10, original,
                275, "Telangana", "High", 24, true)
        };

        foreach (Shipment shipment in examples)
        {
            Console.WriteLine(
                $"{shipment.GetType().Name}: Rs. {shipment.CalculateDeliveryCharge():F2}");
        }

        ITrackable trackable = (ITrackable)examples[2];
        delivery.Track(trackable);

        DemonstrateExceptions();

        Console.WriteLine("\nStarting Courier Management System...\n");
    }

    static void DemonstrateExceptions()
    {
        Console.WriteLine("\nControlled Exception Tests:");

        try
        {
            int.Parse("abc");
        }
        catch (FormatException)
        {
            Console.WriteLine("FormatException: Text is not a number.");
        }

        try
        {
            int.Parse("999999999999999999999999999");
        }
        catch (OverflowException)
        {
            Console.WriteLine("OverflowException: Number is too large.");
        }

        try
        {
            int charge = 500;
            int zero = 0;
            Console.WriteLine(charge / zero);
        }
        catch (DivideByZeroException)
        {
            Console.WriteLine("DivideByZeroException: Cannot divide by zero.");
        }

        try
        {
            Shipment? missing = null;
            Console.WriteLine(missing!.ShipmentId);
        }
        catch (NullReferenceException)
        {
            Console.WriteLine("NullReferenceException: Shipment is uninitialized.");
        }

        try
        {
            Shipment[] empty = Array.Empty<Shipment>();
            Console.WriteLine(empty[0].ShipmentId);
        }
        catch (IndexOutOfRangeException)
        {
            Console.WriteLine("IndexOutOfRangeException: Invalid shipment index.");
        }

        try
        {
            string path = "missing_shipment_report.txt";

            if (!File.Exists(path))
                throw new FileNotFoundException("Shipment report does not exist.");

            Console.WriteLine(File.ReadAllText(path));
        }
        catch (FileNotFoundException ex)
        {
            Console.WriteLine($"FileNotFoundException: {ex.Message}");
        }

        try
        {
            throw new ArgumentException("Invalid delivery charge.");
        }
        catch (ArgumentException ex) when (ex.Message.Contains("delivery"))
        {
            Console.WriteLine($"Exception filter handled: {ex.Message}");
        }
        finally
        {
            Console.WriteLine("Exception demonstrations completed.");
        }
    }
}