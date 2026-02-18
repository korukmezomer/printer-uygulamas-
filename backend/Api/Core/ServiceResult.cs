namespace Api.Core
{
    public class ServiceResult<T>
    {
        public bool success { get; set; }
        public T? data { get; set; }
        public string message { get; set; } = string.Empty;
    }

    public class ServiceResult
    {
        public bool success { get; set; }
        public object? data { get; set; }
        public string message { get; set; } = string.Empty;
    }
} 