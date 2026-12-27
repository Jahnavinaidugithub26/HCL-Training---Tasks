using CourierManagement.Exceptions;
using CourierManagement.Models;

namespace CourierManagement.Utilities;

public static class InputHelper
{
    public static string ReadText(string prompt)
    {
        while (true)
        {
            Console.Write(prompt);
            string value = Console.ReadLine()?.Trim() ?? "";

            if (value.Length > 0)
                return value;

            Console.WriteLine("This field cannot be empty. Try again.");
        }
    }

    public static double ReadNumber(string prompt)
    {
        while (true)
        {
            try
            {
                Console.Write(prompt);
                double value = double.Parse(Console.ReadLine() ?? "");

                if (!double.IsFinite(value) || value <= 0)
                    throw new ArgumentException("Enter a positive finite number.");

                return value;
            }
            catch (FormatException)
            {
                Console.WriteLine("Invalid format. Enter a number.");
            }
            catch (OverflowException)
            {
                Console.WriteLine("Number is outside the supported range.");
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }
    }

    public static double ReadWeight()
    {
        while (true)
        {
            try
            {
                Console.Write("Enter Package Weight: ");
                double weight = double.Parse(Console.ReadLine() ?? "");

                if (!double.IsFinite(weight) || weight <= 0 || weight > 50)
                    throw new InvalidWeightException(
                        "Package weight must be greater than 0 and not exceed 50 kg.");

                return weight;
            }
            catch (FormatException)
            {
                Console.WriteLine("Exception: FormatException");
                Console.WriteLine("Enter a numeric package weight.");
            }
            catch (OverflowException)
            {
                Console.WriteLine("Exception: OverflowException");
                Console.WriteLine("Package weight is too large.");
            }
            catch (InvalidWeightException ex)
            {
                Console.WriteLine($"Exception: {ex.GetType().Name}");
                Console.WriteLine($"Message: {ex.Message}");
            }
            finally
            {
                Console.WriteLine("Weight input attempt completed.");
            }

            Console.WriteLine("Please enter a valid package weight.");
        }
    }

    public static string ReadDestination(string source)
    {
        while (true)
        {
            try
            {
                Console.Write("Enter Destination: ");
                string destination = Console.ReadLine()?.Trim() ?? "";

                if (string.IsNullOrWhiteSpace(destination) ||
                    string.Equals(source, destination,
                        StringComparison.OrdinalIgnoreCase))
                    throw new InvalidDestinationException(
                        "Please provide a valid shipment destination.");

                return destination;
            }
            catch (InvalidDestinationException ex)
            {
                Console.WriteLine($"Exception: {ex.GetType().Name}");
                Console.WriteLine(ex.Message);
            }
        }
    }

    public static PackageDimensions ReadDimensions()
    {
        double length = ReadNumber("Enter Length (cm): ");
        double width = ReadNumber("Enter Width (cm): ");
        double height = ReadNumber("Enter Height (cm): ");

        return new PackageDimensions(length, width, height);
    }

    public static int ReadChoice(string prompt, int min, int max)
    {
        while (true)
        {
            Console.Write(prompt);

            if (int.TryParse(Console.ReadLine(), out int value) &&
                value >= min && value <= max)
                return value;

            Console.WriteLine($"Enter a number between {min} and {max}.");
        }
    }

    public static decimal ReadAmount(string prompt)
    {
        while (true)
        {
            Console.Write(prompt);

            if (decimal.TryParse(Console.ReadLine(), out decimal amount) &&
                amount >= 0 && amount <= 1000000000m)
                return amount;

            Console.WriteLine("Enter a valid non-negative amount.");
        }
    }

    public static bool ReadYesNo(string prompt)
    {
        while (true)
        {
            Console.Write(prompt + " (Y/N): ");
            string answer = (Console.ReadLine() ?? "").Trim().ToUpperInvariant();

            if (answer == "Y") return true;
            if (answer == "N") return false;

            Console.WriteLine("Enter Y or N.");
        }
    }
}