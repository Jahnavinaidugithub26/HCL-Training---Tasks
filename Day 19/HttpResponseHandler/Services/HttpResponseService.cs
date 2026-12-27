using HttpResponseHandler.Models;
using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private static int totalRequests;
    private static int successful;
    private static int redirections;
    private static int clientErrors;
    private static int serverErrors;

    private readonly List<string> history = new();
    private ApiResponse? cachedResponse;

    public ApiResponse ProcessRequest(
        int statusCode, string url, string method)
    {
        totalRequests++;

        try
        {
            ApiResponse response = HandleResponse(statusCode, url, method);

            DisplayResponse(response, url);
            return response;
        }
        catch (HttpResponseException ex)
        {
            history.Add(
                $"{ex.Timestamp:HH:mm:ss} | {method} {url} | " +
                $"{ex.StatusCode} {ex.StatusName}");

            throw;
        }
        finally
        {
            Console.WriteLine("Request execution completed.");
            Console.WriteLine(
                $"Request execution timestamp: {DateTime.Now:yyyy-MM-dd HH:mm:ss}");
            Console.WriteLine($"Total processed requests: {totalRequests}");
        }
    }

    public ApiResponse HandleResponse(
        int statusCode, string url, string method)
    {
        int[] supported =
        {
            200, 201, 202, 204,
            301, 302, 303, 304, 307, 308,
            400, 401, 403, 404, 405, 408, 409, 422, 429,
            500, 501, 502, 503, 504
        };

        if (!supported.Contains(statusCode))
        {
            throw new ArgumentOutOfRangeException(
                nameof(statusCode), "Unsupported HTTP status code.");
        }

        if (statusCode >= 200 && statusCode < 300)
            successful++;
        else if (statusCode >= 300 && statusCode < 400)
            redirections++;
        else if (statusCode >= 400 && statusCode < 500)
            clientErrors++;
        else if (statusCode >= 500 && statusCode < 600)
            serverErrors++;

        switch (statusCode)
        {
            case 200:
                return Success(
                    200, "OK",
                    "Request processed successfully.", "Profile data");

            case 201:
                return Success(
                    201, "Created",
                    "Resource created successfully.", "New resource");

            case 202:
                return Success(
                    202, "Accepted",
                    "Request accepted for processing.", "Queued");

            case 204:
                return Success(
                    204, "No Content",
                    "Request completed without response data.", null);

            case 301:
            case 302:
            case 303:
            case 307:
            case 308:
                RedirectRequest(statusCode, url, method);
                break;

            case 304:
                cachedResponse ??= new ApiResponse(
                    200, "OK", "Cached profile",
                    "Profile data", DateTime.Now);

                return new ApiResponse(
                    304, "Not Modified",
                    "Resource unchanged. Reusing cached data.",
                    cachedResponse.Data, DateTime.Now);

            case 400:
                throw new BadRequestException(url);

            case 401:
                throw new UnauthorizedException(url);

            case 403:
                throw new ForbiddenException(url);

            case 404:
                throw new NotFoundException(url);

            case 405:
                throw new MethodNotAllowedException(url);

            case 408:
                throw new RequestTimeoutException(url);

            case 409:
                throw new ConflictException(url);

            case 422:
                throw new UnprocessableContentException(url);

            case 429:
                throw new TooManyRequestsException(url);

            case 500:
                throw new InternalServerErrorException(url);

            case 501:
                throw new HttpResponseHandler.Exceptions.NotImplementedException(url);

            case 502:
                throw new BadGatewayException(url);

            case 503:
                throw new ServiceUnavailableException(url);

            case 504:
                throw new GatewayTimeoutException(url);

            default:
                throw new ArgumentOutOfRangeException(
                    nameof(statusCode), "Unsupported HTTP status code.");
        }

        throw new InvalidOperationException("Redirection was not handled.");
    }

    private ApiResponse Success(
        int code, string name, string message, object? data)
    {
        ApiResponse response = new(
            code, name, message, data, DateTime.Now);

        if (code == 200)
            cachedResponse = response;

        return response;
    }

    public void RedirectRequest(int code, string url, string method)
    {
        string newUrl = url.Replace("/v1/", "/v2/");

        if (newUrl == url)
            newUrl = "/api/v2/profile";

        Console.WriteLine($"Original HTTP Method: {method}");

        if (code == 307 || code == 308)
            Console.WriteLine($"Redirected HTTP Method: {method} (preserved)");
        else if (code == 303)
            Console.WriteLine("Redirected HTTP Method: GET");

        switch (code)
        {
            case 301:
                throw new MovedPermanentlyException(url, newUrl);

            case 302:
                throw new FoundRedirectException(url, newUrl);

            case 303:
                throw new SeeOtherException(url, newUrl);

            case 307:
                throw new TemporaryRedirectException(url, newUrl);

            case 308:
                throw new PermanentRedirectException(url, newUrl);

            default:
                throw new ArgumentOutOfRangeException(nameof(code));
        }
    }

    public void ValidateRequest(bool valid, string url)
    {
        if (!valid)
            throw new BadRequestException(url);
    }

    public void AuthenticateUser(bool hasToken, string url)
    {
        if (!hasToken)
            throw new UnauthorizedException(url);
    }

    public void AuthorizeUser(bool isAdmin, string url)
    {
        if (!isAdmin)
            throw new ForbiddenException(url);
    }

    public void FindResource(bool exists, string url)
    {
        if (!exists)
            throw new NotFoundException(url);
    }

    public void DisplayResponse(ApiResponse response, string url)
    {
        Console.WriteLine("========================================");
        Console.WriteLine("HTTP RESPONSE");
        Console.WriteLine($"Request URL : {url}");
        Console.WriteLine($"Status Code : {response.StatusCode}");
        Console.WriteLine($"Status Name : {response.StatusName}");
        Console.WriteLine(
            $"Category : {(response.StatusCode == 304 ? "Redirection" : "Success")}");
        Console.WriteLine($"Message : {response.Message}");
        Console.WriteLine($"Data : {response.Data ?? "null"}");
        Console.WriteLine($"Record ToString : {response}");

        history.Add(
            $"{response.Timestamp:HH:mm:ss} | {url} | " +
            $"{response.StatusCode} {response.StatusName}");
    }

    public void DisplayHistory()
    {
        Console.WriteLine("========================================");
        Console.WriteLine("REQUEST HISTORY");

        if (history.Count == 0)
            Console.WriteLine("No requests processed.");

        foreach (string entry in history)
            Console.WriteLine(entry);
    }

    public (int TotalRequests, int SuccessfulResponses,
            int RedirectionResponses, int ClientSideErrors,
            int ServerSideErrors) GetResponseStatistics()
    {
        return (totalRequests, successful, redirections,
                clientErrors, serverErrors);
    }
}