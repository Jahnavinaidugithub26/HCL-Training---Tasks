using System;
using System.Collections.Generic;

class BankAccount
{
    // Instance variables
    private long accountNumber;
    private string accountHolderName = "";
    private decimal balance;
    private string accountType = "";
    private int age;
    private char gender;
    private bool isActive;

    // Static variables
    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    // Constant and readonly fields
    public const decimal MINIMUM_BALANCE = 500m;
    public const decimal MAXIMUM_WITHDRAWAL = 25000m;
    private readonly DateTime accountCreatedDate = DateTime.Now;

    private int pin;
    private List<Transaction> transactions = new List<Transaction>();

    public long AccountNumber => accountNumber;

    public void CreateAccount()
    {
        long number;
        do
        {
            Console.Write("Enter account number: ");
            if (long.TryParse(Console.ReadLine(), out number)
                && ValidateAccountNumber(number))
                break;

            Console.WriteLine("Enter a valid positive account number.");
        } while (true);

        accountNumber = number;

        Console.Write("Enter account holder name: ");
        accountHolderName = Console.ReadLine() ?? "";

        Console.Write("Enter age: ");
        while (!int.TryParse(Console.ReadLine(), out age) || age <= 0)
            Console.Write("Enter a valid age: ");

        Console.Write("Enter gender (M/F/O): ");
        gender = char.ToUpper(Console.ReadKey().KeyChar);
        Console.WriteLine();

        Console.WriteLine("1. Savings Account");
        Console.WriteLine("2. Current Account");
        Console.WriteLine("3. Salary Account");
        Console.Write("Select account type: ");

        switch (Console.ReadLine())
        {
            case "1": accountType = "Savings"; break;
            case "2": accountType = "Current"; break;
            case "3": accountType = "Salary"; break;
            default:
                Console.WriteLine("Invalid type. Using Savings.");
                accountType = "Savings";
                break;
        }

        Console.Write("Enter initial balance: ");
        while (!decimal.TryParse(Console.ReadLine(), out balance)
               || balance < MINIMUM_BALANCE)
            Console.Write("Enter at least Rs. 500: ");

        Console.Write("Set a sample 4-digit PIN: ");
        while (!int.TryParse(Console.ReadLine(), out pin)
               || pin < 1000 || pin > 9999)
            Console.Write("Enter a valid 4-digit PIN: ");

        isActive = true;
        totalAccounts++;
        Console.WriteLine("Account created successfully!");
    }

    public bool VerifyPin()
    {
        int attempts = 0;
        while (attempts < 3)
        {
            Console.Write("Enter PIN: ");
            if (int.TryParse(Console.ReadLine(), out int enteredPin)
                && enteredPin == pin)
                break;

            attempts++;
            Console.WriteLine($"Incorrect PIN. Attempts left: {3 - attempts}");
        }

        if (attempts == 3)
        {
            Console.WriteLine("Account Temporarily Locked");
            return false;
        }

        return true;
    }

    private void AddTransaction(string type, decimal amount)
    {
        totalTransactions++;
        transactions.Add(new Transaction(totalTransactions, type,
            amount, balance));
    }

    public void Deposit(decimal amount)
    {
        if (!isActive)
        {
            Console.WriteLine("Account is inactive.");
            return;
        }

        if (amount > 0)
        {
            decimal previous = balance;
            UpdateBalance(ref balance, amount);
            AddTransaction("Deposit", amount);
            Console.WriteLine($"Previous Balance: Rs. {previous:F2}");
            Console.WriteLine($"Updated Balance: Rs. {balance:F2}");
            Console.WriteLine("Transaction Completed Successfully!");
        }
        else
            Console.WriteLine("Invalid deposit amount.");
    }

    public void Withdraw(decimal amount)
    {
        if (isActive)
        {
            if (amount > 0)
            {
                if (amount <= MAXIMUM_WITHDRAWAL)
                {
                    if (balance - amount >= MINIMUM_BALANCE)
                    {
                        balance -= amount;
                        AddTransaction("Withdrawal", amount);
                        Console.WriteLine($"Withdrawal successful. Balance: Rs. {balance:F2}");
                    }
                    else
                        Console.WriteLine("Insufficient balance or minimum balance violation.");
                }
                else
                    Console.WriteLine("Maximum withdrawal is Rs. 25000.");
            }
            else
                Console.WriteLine("Invalid withdrawal amount.");
        }
        else
            Console.WriteLine("Account is inactive.");
    }

    public decimal CheckBalance()
    {
        return balance;
    }

    public string GetCustomerCategory()
    {
        if (balance >= 100000m)
            return "Platinum";
        else if (balance >= 50000m)
            return "Gold";
        else if (balance >= 10000m)
            return "Silver";
        else
            return "Regular";
    }

    public void DisplayAccountDetails()
    {
        Console.WriteLine("\n========== BANK ACCOUNT DETAILS ==========");
        Console.WriteLine($"Bank Name       : {bankName}");
        Console.WriteLine($"Account Number  : {accountNumber}");
        Console.WriteLine($"Account Holder  : {accountHolderName}");
        Console.WriteLine($"Account Type    : {accountType}");
        Console.WriteLine($"Balance         : Rs. {balance:F2}");
        Console.WriteLine($"Age             : {age}");
        Console.WriteLine($"Gender          : {gender}");
        Console.WriteLine($"Account Status  : {(isActive ? "Active" : "Inactive")}");
        Console.WriteLine($"Customer Type   : {GetCustomerCategory()}");
        Console.WriteLine($"Created Date    : {accountCreatedDate:d}");
    }

    public void DisplayTransactions()
    {
        if (transactions.Count == 0)
        {
            Console.WriteLine("No transactions available.");
            return;
        }

        foreach (Transaction transaction in transactions)
            transaction.Display();
    }

    public decimal CalculateInterest()
    {
        decimal rate = accountType switch
        {
            "Savings" => 4m,
            "Current" => 0m,
            "Salary" => 3.5m,
            _ => 0m
        };

        decimal interest = CalculateAnnualInterest(balance, rate);
        Console.WriteLine($"Annual Interest Rate: {rate}%");
        Console.WriteLine($"Annual Interest: Rs. {interest:F2}");
        Console.WriteLine($"Original Balance: Rs. {balance:F2}");

        decimal projectedBalance = balance;
        Console.WriteLine("\nProjected Balance for Next 5 Years:");

        for (int year = 1; year <= 5; year++)
        {
            projectedBalance += CalculateAnnualInterest(projectedBalance, rate);
            Console.WriteLine($"Year {year}: Rs. {projectedBalance:F2}");
        }

        return interest;
    }

    public void TransferAmount(BankAccount receiver, decimal amount)
    {
        if (!isActive || !receiver.isActive || receiver == this)
        {
            Console.WriteLine("Invalid sender or receiver.");
            return;
        }

        if (amount <= 0 || balance - amount < MINIMUM_BALANCE)
        {
            Console.WriteLine("Invalid amount or insufficient balance.");
            return;
        }

        balance -= amount;
        receiver.balance += amount;

        AddTransaction("Transfer Sent", amount);
        receiver.AddTransaction("Transfer Received", amount);

        Console.WriteLine("Transfer successful!");
    }

    // Demonstrate continue
    public void ProcessDeposits(decimal[] amounts)
    {
        foreach (decimal amount in amounts)
        {
            if (amount <= 0)
                continue;

            Deposit(amount);
        }
    }

    // Static methods
    public static void DisplayBankName()
    {
        Console.WriteLine(bankName);
    }

    public static void DisplayBankStatistics()
    {
        Console.WriteLine($"Bank Name: {bankName}");
        Console.WriteLine($"Total Accounts: {totalAccounts}");
        Console.WriteLine($"Total Transactions: {totalTransactions}");
    }

    public static bool ValidateAccountNumber(long number)
    {
        return number > 0;
    }

    public static void DisplayMenu()
    {
        Console.WriteLine("\n========== BANKING MANAGEMENT SYSTEM ==========");
        Console.WriteLine("1. Create Bank Account");
        Console.WriteLine("2. Deposit Amount");
        Console.WriteLine("3. Withdraw Amount");
        Console.WriteLine("4. Check Balance");
        Console.WriteLine("5. Display Account Details");
        Console.WriteLine("6. Display Transaction History");
        Console.WriteLine("7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount");
        Console.WriteLine("9. Display Bank Statistics");
        Console.WriteLine("10. Exit");
        Console.Write("Enter your choice: ");
    }

    // Pass by value
    public static decimal CalculateAnnualInterest(decimal balance, decimal rate)
    {
        return balance * rate / 100m;
    }

    // Ref parameter
    public static void UpdateBalance(ref decimal balance, decimal amount)
    {
        balance += amount;
    }

    // Out parameters
    public static void CalculateLoanDetails(decimal loanAmount,
        decimal rate, int years, out decimal totalInterest,
        out decimal totalRepayment, out decimal monthlyInstallment)
    {
        totalInterest = loanAmount * rate * years / 100m;
        totalRepayment = loanAmount + totalInterest;
        monthlyInstallment = totalRepayment / (years * 12m);
    }
}