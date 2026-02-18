namespace Api.Core
{
    public class Result<T>
    {
        public bool success { get; set; }
        public string message { get; set; } = string.Empty;
        public T? data { get; set; }

        public static Result<T> Success(T data, string message = "") => new Result<T> { success = true, data = data, message = message };
        public static Result<T> Failure(string message) => new Result<T> { success = false, message = message };
        
        // Alias methods for compatibility
        public static Result<T> SuccessResult(T data, string message = "") => Success(data, message);
        public static Result<T> FailureResult(string message) => Failure(message);
    }
}
