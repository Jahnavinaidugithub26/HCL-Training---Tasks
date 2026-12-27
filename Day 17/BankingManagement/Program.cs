using System;
using System.Collections.Generic;

class Program
{
    static List<BankAccount> accounts = new List<BankAccount>();

    static void Main()
    {
        Console.WriteLine("Welcome to ABC Bank");
        Console.Write("Press any key to start...");
        Console.ReadKey();
        Console.Clear();

        // Create two separate objects using user input
        for (int i = 0; i < 2; i++)
        {
            Console.WriteLine($"\nCreate Account {i + 1}");
            CreateAccount();
        }

        string choice;

        do
        {
            BankAccount.DisplayMenu();
            choice = Console.ReadLine() ?? "";

            switch (choice)
            {
                case "1":
                    CreateAccount();
                    break;

                case "2":
                {
                    BankAccount? account = SelectAccount();
                    if (account != null && account.VerifyPin())
                        account.Deposit(ReadAmount());
                    break;
                }

                case "3":
                {
                    BankAccount? account = SelectAccount();
                    if (account != null && account.VerifyPin())
                        account.Withdraw(ReadAmount());
                    break;
                }

                case "4":
                {
                    BankAccount? account = SelectAccount();
                    if (account != null && account.VerifyPin())
                        Console.WriteLine($"Balance: Rs. {account.CheckBalance():F2}");
                    break;
                }

                case "5":
                {
                    BankAccount? account = SelectAccount();
                    if (account != null && account.VerifyPin())
                        account.DisplayAccountDetails();
                    break;
                }

                case "6":
                {
                    BankAccount? account = SelectAccount();
                    if (account != null && account.VerifyPin())
                        account.DisplayTransactions();
                    break;
                }

                case "7":
                {
                    BankAccount? account = SelectAccount();
                    if (account != null && account.VerifyPin())
                        account.CalculateInterest();
                    break;
                }

                case "8":
                {
                    Console.WriteLine("Select sender account:");
                    BankAccount? sender = SelectAccount();

                    if (sender == null || !sender.VerifyPin())
                        break;

                    Console.WriteLine("Select receiver account:");
                    BankAccount? receiver = SelectAccount();

                    if (receiver != null)
                        sender.TransferAmount(receiver, ReadAmount());
                    break;
                }

                case "9":
                    BankAccount.DisplayBankStatistics();
                    break;

                case "10":
                    Console.WriteLine("Thank you for using ABC Bank!");
                    break;

                default:
                    Console.WriteLine("Invalid menu option.");
                    break;
            }
        } while (choice != "10");
    }
    static void DemonstrateParameters()
{
    // Pass by value
    decimal originalBalance = 10000m;
    decimal interest = BankAccount.CalculateAnnualInterest(
        originalBalance, 4m);

    Console.WriteLine($"Interest: Rs. {interest}");
    Console.WriteLine($"Original Balance: Rs. {originalBalance}");

    // Ref parameter
    decimal balance = 5000m;
    Console.WriteLine($"Before: Rs. {balance}");
    BankAccount.UpdateBalance(ref balance, 2000m);
    Console.WriteLine($"After: Rs. {balance}");

    // Out parameters
    BankAccount.CalculateLoanDetails(100000m, 10m, 2,
        out decimal totalInterest,
        out decimal totalRepayment,
        out decimal monthlyInstallment);

    Console.WriteLine($"Total Interest: Rs. {totalInterest:F2}");
    Console.WriteLine($"Total Repayment: Rs. {totalRepayment:F2}");
    Console.WriteLine($"Monthly Installment: Rs. {monthlyInstallment:F2}");
}

    static void CreateAccount()
    {
        BankAccount account = new BankAccount();
        account.CreateAccount();

        foreach (BankAccount existing in accounts)
        {
            if (existing.AccountNumber == account.AccountNumber)
            {
                Console.WriteLine("Account number already exists. Try again.");
                return;
            }
        }

        accounts.Add(account);
    }

    static BankAccount? SelectAccount()
    {
        Console.Write("Enter account number: ");
        if (long.TryParse(Console.ReadLine(), out long number))
        {
            foreach (BankAccount account in accounts)
            {
                if (account.AccountNumber == number)
                    return account;
            }
        }

        Console.WriteLine("Account not found.");
        return null;
    }

static decimal ReadAmount()
{
    decimal amount;
    Console.Write("Enter amount: ");

    while (!decimal.TryParse(Console.ReadLine(), out amount))
        Console.Write("Invalid input. Enter amount: ");

    return amount;
}
}