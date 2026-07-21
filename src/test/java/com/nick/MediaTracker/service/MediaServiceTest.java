// package com.nick.MediaTracker.service;

// import org.junit.jupiter.api.Test;  
// import org.junit.jupiter.api.extension.ExtendWith;  
  
// import com.nick.MediaTracker.repository.*;
// import com.nick.MediaTracker.mapper.*;
// import com.nick.MediaTracker.service.*;


// import org.mockito.InjectMocks;  
// import org.mockito.Mock;  
// import org.mockito.junit.jupiter.MockitoExtension;
// import org.springframework.scheduling.config.Task;

// import static org.junit.jupiter.api.Assertions.*;  
// import static org.mockito.Mockito.*;  
  
// import java.time.LocalDate;  
// import java.util.Optional;  

// @ExtendWith(MockitoExtension.class)  
// public class MediaServiceTest {
//     @Mock  
//     private MediaRepository mediaRepository;  
    
//     @Mock  
//     private MediaMapper mediaMapper;  
    
//     @InjectMocks  
//     private TaskService taskService;  
// }
  

  
// @Test  
// void createTask_shouldSaveTaskAndReturnResponseDto() {  
// TaskRequestDto request = new TaskRequestDto(  
// "Study Spring Boot",  
// false,  
// Priority.HIGH,  
// LocalDate.now()  
// );  
  
// Task task = new Task();  
// task.setTitle(request.getTitle());  
// task.setCompleted(request.isCompleted());  
// task.setPriority(request.getPriority());  
// task.setDueDate(request.getDueDate());  
  
// Task savedTask = new Task();  
// savedTask.setId(1L);  
// savedTask.setTitle(request.getTitle());  
// savedTask.setCompleted(request.isCompleted());  
// savedTask.setPriority(request.getPriority());  
// savedTask.setDueDate(request.getDueDate());  
  
// TaskResponseDto response = new TaskResponseDto(  
// 1L,  
// "Study Spring Boot",  
// false,  
// Priority.HIGH,  
// request.getDueDate(),  
// null,  
// null  
// );  
  
// when(taskMapper.toEntity(request)).thenReturn(task);  
// when(taskRepository.save(task)).thenReturn(savedTask);  
// when(taskMapper.toResponseDto(savedTask)).thenReturn(response);  
  
// TaskResponseDto result = taskService.createTask(request);  
  
// assertEquals(1L, result.getId());  
// assertEquals("Study Spring Boot", result.getTitle());  
// assertEquals(Priority.HIGH, result.getPriority());  
  
// verify(taskRepository).save(task);  
// }  
  
// @Test  
// void getTaskById_shouldThrowExceptionWhenTaskMissing() {  
// when(taskRepository.findById(1L)).thenReturn(Optional.empty());  
  
// assertThrows(TaskNotFoundException.class, () -> taskService.getTaskById(1L));  
  
// verify(taskRepository).findById(1L);  
// }  
// }  
// ```  
 