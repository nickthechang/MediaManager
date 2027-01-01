package com.nick.MediaTracker.common.dto;

public class ApiResponse<T> {  
  
    private Boolean success;  
    private T data;  
    private String message;  
    
    public ApiResponse() {  
    }  
    
    public ApiResponse(Boolean success, T data, String message) {  
        this.success = success;  
        this.data = data;  
        this.message = message;  
    }  
    
    public static <T> ApiResponse<T> success(T data) {  
        return new ApiResponse<>(true, data, null);  
    }  
    
    public static <T> ApiResponse<T> success(String message, T data) {  
        return new ApiResponse<>(true, data, message);  
    }  
    
    public static <T> ApiResponse<T> error(String message) {  
        return new ApiResponse<>(false, null, message);  
    }  
    
    public Boolean isSuccess() {  
        return success;  
    }  
    
    public T getData() {  
        return data;  
    }  
    
    public String getMessage() {  
        return message;  
    }  
}  