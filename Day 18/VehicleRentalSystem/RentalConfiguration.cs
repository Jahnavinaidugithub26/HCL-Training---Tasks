class RentalConfiguration
{
    public string CompanyName { get; }

    private RentalConfiguration()
    {
        CompanyName = Vehicle.companyName;
    }

    public static RentalConfiguration Create()
    {
        return new RentalConfiguration();
    }
}