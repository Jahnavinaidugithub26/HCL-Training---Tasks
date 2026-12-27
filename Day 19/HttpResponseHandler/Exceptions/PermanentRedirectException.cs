namespace HttpResponseHandler.Exceptions;

public class PermanentRedirectException : RedirectionException
{
    public PermanentRedirectException(string url, string redirectUrl)
        : base(308, "Permanent Redirect", url, redirectUrl,
               "Resource redirection: Permanent Redirect.")
    {
    }
}
