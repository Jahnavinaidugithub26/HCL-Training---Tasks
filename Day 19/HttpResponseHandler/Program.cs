using HttpResponseHandler.Services;
using HttpResponseHandler.Exceptions;

class Program
{
    static readonly HttpResponseService service = new();

    static readonly int[] successCodes = { 200, 201, 202, 204 };
    static readonly int[] redirectCodes = { 301, 302, 303, 304, 307, 308 };
    static readonly int[] clientCodes = { 400, 401, 403, 404, 405, 408, 409, 422, 429 };
    static readonly int[] serverCodes = { 500, 501, 502, 503, 504 };

    static void Main()
    {
        while (true)
        {
            DisplayMenu();
            int choice = ReadNumber("Enter your choice: ");

            if (choice == 8)
            {
                Console.WriteLine("Thank you for using the application.");
                break;
            }

            if (choice == 6)
            {
                service.DisplayHistory();
                continue;
            }

            if (choice == 7)
            {
                DisplayStatistics();
                continue;
            }

            int[]? codes = choice switch
            {
                1 => successCodes,
                2 => redirectCodes,
                3 => clientCodes,
                4 => serverCodes,
                5 => null,
                _ => null
            };

            if (choice < 1 || choice > 5)
            {
                Console.WriteLine("Invalid menu choice.");
                continue;
            }

            if (codes != null)
                DisplayAvailableCodes(codes);

            int code = ReadNumber("Enter HTTP status code: ");

            if (codes != null && !codes.Contains(code))
            {
                Console.WriteLine("Select a code from the chosen category.");
                continue;
            }

            string url = code switch
            {
                301 or 302 or 303 or 307 or 308 => "/api/v1/profile",
                403 => "/api/admin/dashboard",
                503 => "/api/reports",
                409 or 422 => "/api/register",
                404 => "/api/resources/999",
                _ => "/api/profile"
            };

            string method = code is 201 or 303 or 307 or 308 or 409 or 422
                ? "POST" : "GET";

            try
            {
                service.ProcessRequest(code, url, method);
            }
            catch (UnauthorizedException ex) when (ex.StatusCode == 401)
            {
                DisplayException(ex);
                Console.WriteLine("Action: Provide a valid simulated authentication token.");
            }
            catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
            {
                DisplayException(ex);
                Console.WriteLine("Action: Wait before retrying.");
            }
            catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
            {
                DisplayException(ex);
                Console.WriteLine("Action: Retry when the server is available.");
            }
            catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
            {
                DisplayException(ex);
                Console.WriteLine("Action: Upstream request timed out.");
            }
            catch (BadRequestException ex) { DisplayException(ex); }
            catch (ForbiddenException ex) { DisplayException(ex); }
            catch (NotFoundException ex) { DisplayException(ex); }
            catch (MethodNotAllowedException ex) { DisplayException(ex); }
            catch (RequestTimeoutException ex) { DisplayException(ex); }
            catch (ConflictException ex) { DisplayException(ex); }
            catch (UnprocessableContentException ex) { DisplayException(ex); }
            catch (InternalServerErrorException ex) { DisplayException(ex); }
            catch (HttpResponseHandler.Exceptions.NotImplementedException ex)
            {
                DisplayException(ex);
            }
            catch (BadGatewayException ex) { DisplayException(ex); }

            catch (RedirectionException ex)
            {
                Console.WriteLine("========================================");
                Console.WriteLine("REDIRECTION RESPONSE");
                Console.WriteLine($"Original URL : {ex.RequestUrl}");
                Console.WriteLine($"Status Code : {ex.StatusCode}");
                Console.WriteLine($"Status Name : {ex.StatusName}");
                Console.WriteLine($"Redirect URL : {ex.RedirectUrl}");
                Console.WriteLine($"Message : {ex.Message}");
            }
            catch (ClientErrorException ex) { DisplayException(ex); }
            catch (ServerErrorException ex) { DisplayException(ex); }
            catch (HttpResponseException ex) { DisplayException(ex); }
            catch (ArgumentOutOfRangeException ex)
            {
                Console.WriteLine($"Unsupported status code: {ex.Message}");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Unexpected error: {ex.Message}");
            }
        }
    }

    static void DisplayMenu()
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("      HTTP RESPONSE HANDLING SYSTEM");
        Console.WriteLine("========================================");
        Console.WriteLine("1. Simulate Successful Response");
        Console.WriteLine("2. Simulate Redirection Response");
        Console.WriteLine("3. Simulate Client-Side Error");
        Console.WriteLine("4. Simulate Server-Side Error");
        Console.WriteLine("5. Enter Custom HTTP Status Code");
        Console.WriteLine("6. Display Request History");
        Console.WriteLine("7. Display Response Statistics");
        Console.WriteLine("8. Exit");
    }

    static int ReadNumber(string prompt)
    {
        while (true)
        {
            Console.Write(prompt);

            string? input = Console.ReadLine();

            if (input == null)
                return 8;

            if (int.TryParse(input, out int number))
                return number;

            Console.WriteLine("Enter a valid integer.");
        }
    }

    static void DisplayAvailableCodes(int[] codes)
    {
        Console.WriteLine("Available HTTP Status Codes:");

        foreach (int code in codes)
            Console.WriteLine($"{code} - {GetStatusName(code)}");
    }

    static string GetStatusName(int code)
    {
        return code switch
        {
            200 => "OK",
            201 => "Created",
            202 => "Accepted",
            204 => "No Content",
            301 => "Moved Permanently",
            302 => "Found",
            303 => "See Other",
            304 => "Not Modified",
            307 => "Temporary Redirect",
            308 => "Permanent Redirect",
            400 => "Bad Request",
            401 => "Unauthorized",
            403 => "Forbidden",
            404 => "Not Found",
            405 => "Method Not Allowed",
            408 => "Request Timeout",
            409 => "Conflict",
            422 => "Unprocessable Content",
            429 => "Too Many Requests",
            500 => "Internal Server Error",
            501 => "Not Implemented",
            502 => "Bad Gateway",
            503 => "Service Unavailable",
            504 => "Gateway Timeout",
            _ => "Unknown"
        };
    }

    static void DisplayException(HttpResponseException ex)
    {
        string category = ex.StatusCode >= 500
            ? "SERVER-SIDE ERROR" : "CLIENT-SIDE ERROR";

        Console.WriteLine("========================================");
        Console.WriteLine(category);
        Console.WriteLine($"Request URL : {ex.RequestUrl}");
        Console.WriteLine($"Status Code : {ex.StatusCode}");
        Console.WriteLine($"Status Name : {ex.StatusName}");
        Console.WriteLine($"Exception : {ex.GetType().Name}");
        Console.WriteLine($"Message : {ex.Message}");
        Console.WriteLine($"Timestamp : {ex.Timestamp:yyyy-MM-dd HH:mm:ss}");
    }

    static void DisplayStatistics()
    {
        var stats = service.GetResponseStatistics();

        Console.WriteLine("========================================");
        Console.WriteLine("RESPONSE STATISTICS");
        Console.WriteLine($"Total Requests : {stats.TotalRequests}");
        Console.WriteLine($"Successful Responses : {stats.SuccessfulResponses}");
        Console.WriteLine($"Redirection Responses : {stats.RedirectionResponses}");
        Console.WriteLine($"Client-Side Errors : {stats.ClientSideErrors}");
        Console.WriteLine($"Server-Side Errors : {stats.ServerSideErrors}");
    }
}