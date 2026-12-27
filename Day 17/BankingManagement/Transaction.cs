class Transaction
{
    public int TransactionId { get; set; }
    public string TransactionType { get; set; }
    public decimal Amount { get; set; }
    public DateTime TransactionDate { get; set; }
    public decimal RemainingBalance { get; set; }

    public Transaction(int id, string type,
        decimal amount, decimal balance)
    {
        TransactionId = id;
        TransactionType = type;
        Amount = amount;
        TransactionDate = DateTime.Now;
        RemainingBalance = balance;
    }

    public void Display()
    {
        Console.WriteLine("--------------------------------");
        Console.WriteLine($"Transaction ID : {TransactionId}");
        Console.WriteLine($"Type           : {TransactionType}");
        Console.WriteLine($"Amount         : Rs. {Amount:F2}");
        Console.WriteLine($"Date and Time  : {TransactionDate}");
        Console.WriteLine($"Balance        : Rs. {RemainingBalance:F2}");
    }
}